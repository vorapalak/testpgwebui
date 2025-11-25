===========================
====== PROJECT SETUP ======
===========================

#PREREQUISITE INSTALL TOOLS
----------------
1. Install Node.js - https://nodejs.org
    * using v6.17.1 successfully

2. Visual Studio 2015 C++ or the standalone C++ build tools (ISO can be downloaded from Microsoft)
    * Add Windows 8.1 SDK.

3. Python 2.7.x - https://www.python.org/downloads/release/python-2713/

4. Install build tool - 'npm install -g gulp'

5. Install Project Node Dependencies:
'npm config -g set msvs_version 2015'
'npm install'

6. Install Ruby - https://rubyinstaller.org/downloads/
    * As of 2024-08-30 - using v3.0.7 devkit successfully.

7. Install Rake - 'gem install rake'
    * Ruby must first be installed.
    * As of 2024-08-30 - using v13.0.3 successfully.

*NOTE* - There may be some steps missing as when I was setting up my environment (in 2024), some trial and error was used.

#POINT API TO THE RIGHT ENVIRONMENT
----------------

1. Copy the file "src\main\config.js" and rename it to "config.local.js"

2. Point the "URL" key to the appropriate environment.

3. DO NOT modify or delete the "config.js" file.

#BUILD & RUN PROJECT IN DEVELOPER MODE 
----------------
*NOTES*
1. As of 2024.08.30 - Have not been able to run gulp commands independently, but gulp will run via the rake command.
2. As of 2024.08.30 - Have not been able to successfully standup the application for local testing, causing us to need to deploy 
    to an environment in order to test. Currently using QA for all Dev and QA purposes. Dev doesn't function properly.

1. Compile sass styles to css
'gulp sass'

2. Launch App
'gulp dev-serve' or 'npm start'

#UNIT TESTS

##RUNNING UNIT TESTS 

Tests can be run with one of the following commands

1. 'gulp test': Will run unit tests using Google Chrome, Firefox and IE, given they're installed on local environment
2. 'gulp test-chrome': Will unit tests using Google Chrome
3. 'gulp test-firefox': Will unit tests using Firefox
4. 'gulp test-ie': Will unit tests using Internet Explorer
5. 'npm test': Will unit tests using Google Chrome, Firefox and IE but in 'watch mode', eg, test runner will run everytime a file change is saved. This can also be used for debugging.

##WRITING UNIT TESTS
https://docs.angularjs.org/guide/unit-testing

If you're adding new directives/ modules /etc include them in the karma.conf.js under files:[]

Create your tests sibling with the test target file and with .test.js suffix:

src/components/my-file.js
src/components/my-file.test.js

##COVERAGE
Unit test coverage can be obtained by running `gulp coverage` command. The report will be under coverage/hmtl-report folder

#LINTING
----------------

We use ESLint for linting the code. Lint can be checked with `gulp lint` command that will check all modified files since last commit or it can also check against a given commit `gulp lint --baseCommit [BRANCH NAME|TAG|COMMIT SHA1 ID]`

ESLint can also be configured within your text editor of choice.

Some linting checks:

* No semi-colons at line end
* 2 spaces ident
* Use of `===` operatior instead of `==`

Complete checks can be found at .eslintrc.json file

==========================================
====== BUILD PROJECT FOR PRODUCTION ======
==========================================

Build process for deployment to any of environments (DEV, QA, QA2, UAT and PRODUCTION) is handled by Jenkins

It runs the following tasks:

1. npm install
2. npm run build: This builds IntegratedReportin.Webui .Net solution that includes dropkick deployment project and also 'builds' the UI cold by compiling saas, bundling and minifying js files, cachebusting and related tasks. The output would be under the 'public' folder
3. npm run unit-coverage: runs unit tests generating code coverage report
4. packages everything that is needed to deploy under 'deployment' folder

===================
====== OTHER ======
===================

###INSTALLING BOWER DEPENDENCIES
Normal process of installing Bower
'bower install --save <name of repo>'


###ADD BOWER DEPENDECIES TO INDEX.html
'gulp bower'

=============================
====== TROUBLESHOOTING ======
=============================
###BUILD ERRORS
1. If you are setup to build PGO reporting applications you may need to remove this section from the file: Microsoft.Cpp.x64.user.props
<PropertyGroup/>
    <ExecutablePath>$(ExecutablePath)</ExecutablePath>
    <IncludePath>C:\Program Files\IBM\SQLLib\Include;c:\Program Files (x86)\PressGaney\Include;$(IncludePath)</IncludePath>
    <ReferencePath>$(ReferencePath)</ReferencePath>
    <LibraryPath>$(LibraryPath);C:\Program Files\IBM\SQLLib\Lib\Win32</LibraryPath>
    <SourcePath>$(SourcePath)</SourcePath>
<PropertyGroup />

2. Make sure Python 2.7, MSBuild and the C++ compiler for VS 2015 are in the system path. 
    Example: 
    c:\python27
    c:\Program Files (x86)\MSBuild\14.0\Bin
    c:\Program Files (x86)\Microsoft Visual Studio 14.0\VC\bin
    
