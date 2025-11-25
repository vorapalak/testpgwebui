require_relative 'survey-solutions-builds/build_tasks'
require_relative 'survey-solutions-builds/build_controller'

def banner(message)
  "[ #{message} ]".upcase.rjust(40, '-').ljust(80, '-')
end

def match_or_raise(text, regexp)
  regexp.match(text)[1] or raise "#{banner('failed')}\n#{text}"
end

def run(command)
    success = system command
    raise 'failed' unless success
end

task :default do
  Rake::Task[:install].invoke
  Rake::Task[:build].invoke
  Rake::Task[:unit].invoke
  Rake::Task[:pack].invoke
end

task :install do
  puts banner('install')
  run 'npm install'
end

task :build do |t, args|
  puts banner('build')
  Rake::Task['build_solution'].invoke 'IntegratedReporting.Webui.sln', 'Release', 'Any CPU'
  run 'npm run build'
end


task :unit do |t, args|
  puts banner('unit')
  run 'npm run unit'
end

task :unit_coverage do |t, args|
  puts banner('unit_coverage')
  run 'npm run unit-coverage'
end

task :pack do
  puts banner('pack')

  sln_deployment = "IntegratedReporting.Webui.Deployment"
  ss_deployment = 'survey-solutions-deployment'

  sources = {
    "." => ['survey-solutions-deployment/SurveySolutions.Deployment/DeploymentScripts/QaDeploy.bat',
            'survey-solutions-deployment/SurveySolutions.Deployment/DeploymentScripts/DevDeploy.bat',
            'survey-solutions-deployment/SurveySolutions.Deployment/DeploymentScripts/UatDeploy.bat',
            'survey-solutions-deployment/SurveySolutions.Deployment/DeploymentScripts/ProdDeploy.bat'],
    'dropkick' => [
      "#{ss_deployment}/3rd party/dropkick",
      "#{sln_deployment}/bin/{configuration}"
    ],
    'dropkick/settings' => "#{sln_deployment}/Settings",
    "Application" => [
      { "source" => "public/", "copyFolder" => true }
    ]
  }

  BuildController.configuration = 'Release'
  BuildController.platform = 'Any CPU'
  BuildController.copy_to_deployment_folder sources
end

task :do_deploy_for, [:environment] do |t, args|
  args.with_defaults :environment => 'Local'

  if args[:environment] == 'QA'
    Rake::Task['execute_dropkick'].invoke 'QA'
  elsif args[:environment] == 'QA2'
    Rake::Task['execute_dropkick'].invoke 'QA2'
  elsif args[:environment] == 'DEV'
    Rake::Task['execute_dropkick'].invoke 'DEV'
  elsif args[:environment] == 'UAT'
    folder = '\\\\us.pressganey.com\\pgdocs\\Departmental\\IT\\UAT\\PGO2\\integrated-reporting-webui\\release'
    Rake::Task['copy_build_to_folder'].invoke "#{folder}"
  elsif args[:environment] == 'PRODUCTION'
    folder = '\\\\us.pressganey.com\\pgdocs\\Departmental\\IT\\UAT\\PGO2\\integrated-reporting-webui\\release'
    Rake::Task['copy_build_to_folder'].invoke "#{folder}"
  else
    raise "I don't know how to deploy to: #{args[:environment]}"
  end
end

task :lint, [:commit] do |t, args|
  puts banner('Lint')
  run 'npm run lint'
end
