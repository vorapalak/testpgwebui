using dropkick.Configuration.Dsl;

namespace IntegratedReporting.Webui.Deployment
{
    public class IntegratedReportingWebuiDeployment : Deployment<IntegratedReportingWebuiDeployment, IntegratedReportingWebuiSettings>
    {
        public static Role Webui { get; set; }

        public IntegratedReportingWebuiDeployment()
        {
            Define(settings => DeploymentStepsFor(Webui, dropkick => {
                new IntegratedReportingWebuiApplication(dropkick, settings)
                    .StopApplicationPool()
                    .DeployApplicationFilesToInstallDir()
                    .SetupDirectorySecurity()
                    .SetupApplicationConfig()
                    .SetupWebConfig()
                    .SetupWebSite()
                    .StartApplicationPool();
            }));
        }
    }
}