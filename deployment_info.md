# INFORMATION ON DEPLOYMENT

### DEPLOYMENT PREP

1. Will need to get access to your SA account credentials. 
    * SA account format [PartOfLastName][FirstInitial].sa
    * Will need to put in a ticket to get access if you don't already or if you've forgotten your SA password.
2. Will need to have access to the appropriate servers. This application is hosted "on-site".
    * Talk to your manager to find out who can grant access.



### DEPLOYMENT STEPS

1. Create deployment files.
    1. This can be done by running the rake command from the project folder using a command line tool (I used gitbash).
    *NOTE* Using GitBash, I had to explicitly run rake.cmd as running just rake was not performing the action.
2. Move to deployment folder on your machine (more for organization than anything).
3. Log in to server (gppeq-irweb2 for QA) and create a new backup folder using the date in YYYYMMDD.V format where 'V' is the version deployed for that day (first deployment on 8/12/24 would be 20240812.1).
4. Copy files from C:\inetpub\wwwroot\Integrated Reporting WebUI into the backup folder.
5. From your machine, run the .bat file.
    1. Shift + Right-Click and select "Run as different user…".
    2. Enter your SA account information.
    3. Then follow prompts in the console.
6. Copy the password for the user (svc_irpqauser) using right-click.
    * Will need to retrieve this password from a coworker or manager as it's not currently stored in a keyvault.
7. When prompted by the .bat process, right click to paste the password (it won't provide a context menu so you'll trust it pasted).
8. Press enter.
    * If the password didn't paste correctly, you'll probably run into the below issue.
9. Test the site. If it's not working (503). Troubleshoot using the following:
    1. Login to the server (gppeq-irweb2 for QA).
    2. Open the server manager.
    3. Go to IIS.
    4. Right-click the server name and select IIS Manager.
    5. Select 'Application Pools'. IntegratedReportingWebUI should have a status of "stopped".
    6. Select 'IntegratedReportingWebUI'.
    7. Click on 'Advanced Settings…' in the Actions menu to the right.
    8. Scroll down to find identity and copy the user name.
    9. Select the ellipses (…) to open the Application Pool Identity panel.
    10. Click 'Set…' under the 'Custom account:' section.
    11. Enter the username for the pw you copied and the password for that user.
    12. Click OK until you're back out to application pools.
    13. Start the application pool.



### DEPLOYMENT BACKOUT

1. Copy the release files from most recent backup into the application directory (C:\inetpub\wwwroot\Integrated Reporting WebUI).
2. Restart pool.