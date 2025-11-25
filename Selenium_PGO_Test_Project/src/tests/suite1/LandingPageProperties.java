package tests.suite1;  //LoginSelectAccountPageTest



import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.concurrent.TimeUnit;

import org.junit.After;
import org.junit.AfterClass;
import org.junit.Assert;
import org.junit.Assume;
import org.junit.Before;
import org.junit.BeforeClass;
import org.junit.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.firefox.FirefoxDriver;

import com.thoughtworks.selenium.webdriven.commands.IsElementPresent;

import tests.testBase;
import util.TestUtil;

public class LandingPageProperties extends testBase{

	
	@BeforeClass	
	public  static void UT () {
	    // initialize once here
		
		
			//xlsx file 
			try {
				initialize();
			} catch (IOException e) {
				// TODO Auto-generated catch block
				e.printStackTrace();
			}
			if(TestUtil.isSkip("LandingPageProperties"))
				Assume.assumeTrue(false);
			
			
			System.out.println("Executing Landing page verifying properties test");
			// selenium code
			driver.get(CONFIG.getProperty("testSiteName"));
			
		
			TestUtil.takeScreenShot("able to load site" + getCurrentTimeStamp());
			System.out.println("able to load site" + getCurrentTimeStamp());
			// login

			TestUtil.login();
//			TestUtil.doLogin("Kumar.Patel@pg50.com", "Enter123#");
			driver.findElement(By.xpath("//*[@id='account-select']/div[2]/select/option[10]")).click();
			
			getObject("Search_Box").sendKeys("Medical Practice Demo Group");
			getObject("button_Ok_select_Account").click();
		
	}
	
	
	
	
	

	@Test public void LandingPage_Verify_Username() throws InterruptedException{

		
		String accountname_landing=getObject("accountname_landing").getText();
		System.out.println("Selected account name is" + accountname_landing);
		Assert.assertTrue(accountname_landing.contains("Medical Practice Demo Group (50009)"));
		if(getObject("accountname_landing").isDisplayed()==true) {
			System.out.println("Account name is Displayed");
		}else{
			System.out.println("Account name is not Displayed");
		}
		if(getObject("accountname_landing").isEnabled()==true) {
			System.out.println("Account name is clickable");
		}else{
			System.out.println("Account name is not clickable");
		}
		//System.out.println("Selected account name is" + accountname_landing +". It is Enabled "+"and Displayed");
		
	}
	@Test public void LandingPage_Verify_Home() throws InterruptedException{

		
		String landing_home_link=getObject("landing_home_link").getText();
		System.out.println("Top banner displays link as " + landing_home_link);	
		Assert.assertTrue(landing_home_link.contains("Home"));
		
		if(getObject("landing_home_link").isDisplayed()==true) {
			System.out.println("Home button is displayed on Landing page");
		}else{
			System.out.println("Home button is not displayed on Landing page");
		}
		if(getObject("landing_home_link").isEnabled()==true) {
			System.out.println("Home button is clickable on landing page");
		}else{
			System.out.println("Home button is not clickable on landing page");
		}
	}
	@Test public void LandingPage_Verify_MyDashboard() throws InterruptedException{

		
		String landing_MyDashboard_link=getObject("landing_MyDashboard_link").getText();
		System.out.println("Top banner displays link as " + landing_MyDashboard_link);	
		Assert.assertTrue(landing_MyDashboard_link.contains("My Dashboards"));
			if(getObject("landing_MyDashboard_link").isDisplayed()==true) {
			System.out.println("My Dashboard is displayed on Landing page");
		}else{
			System.out.println("My Dashboard is not displayed on Landing page");
		}
		if(getObject("landing_MyDashboard_link").isEnabled()==true) {
			System.out.println("My Dashboard is clickable on landing page");
		}else{
			System.out.println("My Dashboard is not clickable on landing page");
		}		

	}
	@Test public void LandingPage_Verify_Widget() throws InterruptedException{

		
		String landing_Widget_link=getObject("landing_Widget_link").getText();
		System.out.println("Top banner displays link as " + landing_Widget_link);	
		Assert.assertTrue(landing_Widget_link.contains("Widget"));
		if(getObject("landing_Widget_link").isDisplayed()==true) {
		System.out.println("Widget is displayed on Landing page");
		}else{
		System.out.println("Widget is not displayed on Landing page");
		}
		if(getObject("landing_Widget_link").isEnabled()==true) {
		System.out.println("Widget is clickable on landing page");
		}else{
		System.out.println("Widget is not clickable on landing page");
		}
	}

	@Test public void LandingPage_Verify_Export() throws InterruptedException{

		
		String landing_Export_link=getObject("landing_Export_link").getText();
		System.out.println("Top banner displays link as " + landing_Export_link);	
		Assert.assertTrue(landing_Export_link.contains("Export"));
		if(getObject("landing_Export_link").isDisplayed()==true) {
		System.out.println("Export is displayed on Landing page");
		}else{
		System.out.println("Export is not displayed on Landing page");
		}
		if(getObject("landing_Export_link").isEnabled()==true) {
		System.out.println("Export is clickable on landing page");
		}else{
		System.out.println("Export is not clickable on landing page");
		}
	}

	@Test public void LandingPage_Verify_Share() throws InterruptedException{

		
		String landing_Share_link=getObject("landing_Share_link").getText();
		System.out.println("Top banner displays link as " + landing_Share_link);	
		Assert.assertTrue(landing_Share_link.contains("Share"));
		if(getObject("landing_Share_link").isDisplayed()==true) {
		System.out.println("Share is displayed on Landing page");
		}else{
		System.out.println("Share is not displayed on Landing page");
		}
		if(getObject("landing_Share_link").isEnabled()==true) {
		System.out.println("Share is clickable on landing page");
		}else{
		System.out.println("Share is not clickable on landing page");
		}		
	}
	@Test public void LandingPage_Verify_Edit() throws InterruptedException{

		
		String landing_Edit_link=getObject("landing_Edit_link").getText();
		System.out.println("Top banner displays link as " + landing_Edit_link);	
		Assert.assertTrue(landing_Edit_link.contains("Edit"));
		if(getObject("landing_Edit_link").isDisplayed()==true) {
		System.out.println("Edit is displayed on Landing page");
		}else{
		System.out.println("Edit is not displayed on Landing page");
		}
		if(getObject("landing_Edit_link").isEnabled()==true) {
		System.out.println("Edit is clickable on landing page");
		}else{
		System.out.println("Edit is not clickable on landing page");
		}
	}
	@Test public void LandingPage_Verify_PrivacyPolicy() throws InterruptedException{

		
		String landing_Privacy_policy_link=getObject("landing_Privacy_policy_link").getText();
		System.out.println("Top banner displays link as " + landing_Privacy_policy_link);	
		Assert.assertTrue(landing_Privacy_policy_link.contains("Privacy Policy"));
		if(getObject("landing_Privacy_policy_link").isDisplayed()==true) {
			System.out.println("Privacy policy is displayed on Landing page");
			}else{
			System.out.println("Privacy policy is not displayed on Landing page");
			}
			if(getObject("landing_Privacy_policy_link").isEnabled()==true) {
			System.out.println("Privacy policy is clickable on landing page");
			}else{
			System.out.println("Privacy policy is not clickable on landing page");
			}
	}
	@Test public void LandingPage_Verify_TermsOfService() throws InterruptedException{

		
		String landing_Terms_of_service_link=getObject("landing_Terms_of_service_link").getText();
		System.out.println("Bottom bar displays link as " + landing_Terms_of_service_link);	
		Assert.assertTrue(landing_Terms_of_service_link.contains("Terms of Service"));
		if(getObject("landing_Terms_of_service_link").isDisplayed()==true) {
			System.out.println("Terms of service is displayed on Landing page");
			}else{
			System.out.println("Terms of service is not displayed on Landing page");
			}
			if(getObject("landing_Privacy_policy_link").isEnabled()==true) {
			System.out.println("Terms of service is clickable on landing page");
			}else{
			System.out.println("Terms of service is not clickable on landing page");
			}
	}
	
	@Test public void LandingPage_Verify_TradeMark() throws InterruptedException{

		
		String landing_Terms_bottom_info_press_ganey_link=getObject("landing_TradeMark").getText();
		System.out.println("Top banner displays link as " + landing_Terms_bottom_info_press_ganey_link);	
		Assert.assertTrue(landing_Terms_bottom_info_press_ganey_link.contains("© 2016 Press Ganey Associates, Inc. Telephone 800.232.8032"));
		if(getObject("landing_TradeMark").isDisplayed()==true) {
			System.out.println("Information of Press Ganey is displayed on Landing page");
			}else{
			System.out.println("Information of Press Ganey is not displayed on Landing page");
			}
	}
	
@AfterClass
	
	public static  void Closingbrower(){
		
		driver.close();
	}
		

}