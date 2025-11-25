using SurveySolutions.Deployment;

namespace IntegratedReporting.Webui.Deployment
{
    public class IntegratedReportingWebuiSettings : DeploymentSettings
    {
        public string ApplicationPoolUser { get; set; }
        public string ApplicationPool { get; set; }
        public string WebSite { get; set; }
        public string HostName { get; set; }
        public int Port { get; set; }
        public string ApiHost { get; set; }
        public string ResourcesURL { get; set; }
        public string PendoLogging { get; set; }
    }
}
