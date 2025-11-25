using dropkick.Configuration.Dsl;
using dropkick.Configuration.Dsl.Iis;
using dropkick.Configuration.Dsl.Security;
using SurveySolutions.Deployment;
using SurveySolutions.Deployment.dropkick.Configuration.Dsl.Files;
using SurveySolutions.Deployment.Extensions.Iis;
using System.IO;

namespace IntegratedReporting.Webui.Deployment 
{
    public class IntegratedReportingWebuiApplication : Application<IntegratedReportingWebuiApplication>
    {
        private readonly IntegratedReportingWebuiSettings _settings;
        private readonly PasswordVault _passwordVault;

        public IntegratedReportingWebuiApplication(ProtoServer dropkick, IntegratedReportingWebuiSettings settings)
            : base(dropkick, settings)
        {
            _settings = settings;

            if(settings.IsQaEnvironment())
            {
                _settings.Environment = "QA";
            }     
		 
            _passwordVault = new PasswordVault(_settings);
        }

        public IntegratedReportingWebuiApplication SetupApplicationConfig()
        {
            Dropkick.FilePoke(RelateToInstallDir("main/config.js")).Replace("@ApiHost", _settings.ApiHost);
            Dropkick.FilePoke(RelateToInstallDir("main/config.js")).Replace("@PendoLogging", _settings.PendoLogging);

            var leftBarTemplate = FindDynamicFileName("Application/components/left-bar", "left-bar-*html");

            return this;
        }

        public IntegratedReportingWebuiApplication SetupDirectorySecurity()
        {
            Dropkick.Security(o => o.ForPath(_settings.InstallDir, a => a.GrantReadWrite(_settings.ApplicationPoolUser)));
            return this;
        }

        public IntegratedReportingWebuiApplication StopApplicationPool()
        {
            Dropkick.Iis7().ApplicationPool(_settings.ApplicationPool).Stop();
            return this;
        }

        public IntegratedReportingWebuiApplication StartApplicationPool()
        {
            Dropkick.StartAppPoolWhenReady(_settings.ApplicationPool);
            return this;
        }

        public IntegratedReportingWebuiApplication SetupWebConfig()
        {
            return this;
        }

        public IntegratedReportingWebuiApplication SetupWebSite()
        {
            var password = _passwordVault.GetPassword(_settings.ApplicationPoolUser);

            var bindings = new SiteBindings();
            bindings.Add(new HttpBinding("*", _settings.Port, _settings.HostName));

            Dropkick
                .Iis7Site(_settings.WebSite, InstallDir, bindings)
                .SetAppPoolTo(_settings.ApplicationPool, pool => {
                    pool.SetProcessModelIdentity(_settings.ApplicationPoolUser, password);
                    pool.SetRuntimeToV4();
                })
                .SetPathTo(InstallDir);

            return this;
        }

        private string FindDynamicFileName(string deploymentFolderRelativePath, string template)
        {
            var filePath = RelateToDeploymentDir(deploymentFolderRelativePath);
            var file = Directory.GetFiles(filePath, template)[0];
            return string.Format("components/left-bar/{0}", Path.GetFileName(file));
        }
    }
}
