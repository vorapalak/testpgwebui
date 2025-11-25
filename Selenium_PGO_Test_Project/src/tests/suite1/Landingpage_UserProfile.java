	
	package tests.suite1;

	import static org.junit.Assert.assertEquals;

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

	import tests.testBase;
	import util.TestUtil;
	import org.junit.runner.RunWith;




	public class Landingpage_UserProfile extends testBase{
		
		@BeforeClass
		public static void beforeTest() throws IOException{
		
			initialize();
			if(TestUtil.isSkip("Logout_functionality"))
				Assume.assumeTrue(false);
			driver.get(CONFIG.getProperty("testSiteName"));
			
			System.out.println("Executing login test");

			
			
			TestUtil.takeScreenShot("able to load site" + getCurrentTimeStamp());
			System.out.println("able to load site" + getCurrentTimeStamp());
			
			TestUtil.login();
//			TestUtil.doLogin("Kumar.Patel@pg50.com", "Enter123#");
			driver.findElement(By.xpath("//*[@id='account-select']/div[2]/select/option[10]")).click();
			
			driver.manage().timeouts().implicitlyWait(2, TimeUnit.SECONDS);
			driver.findElement(By.xpath("//*[@id='account-select']/div[3]/input")).click();
			
			Assert.assertTrue("able to login with right cred - "+"Pramod.venkataswamy@pg50.com" +" -- "+"Enter123#",true);
			
		}
		
		@Test
		public void LandingPage_Verify_Welcome_Username() throws InterruptedException{

			
			getObject("user_profile_landing_page").click();
			String name = getObject("user_profile_landing_page").getText();
			System.out.println(name);
			Assert.assertTrue(name.contains("Welcome Kumar Patel"));
			driver.manage().timeouts().implicitlyWait(5, TimeUnit.SECONDS); 		
		}
		
		
		@Test
		public void LandingPage_UserSetting_Display_Enable_Clickable() throws InterruptedException{

			
			getObject("user_profile_landing_page").click();
			String name = getObject("user_profile_landing_page").getText();
			System.out.println(name);
			Assert.assertTrue(name.contains("Welcome Kumar Patel"));
			driver.manage().timeouts().implicitlyWait(5, TimeUnit.SECONDS); 
			
			getObject("User_settings").isDisplayed();
			getObject("User_settings").isEnabled();
			driver.manage().timeouts().implicitlyWait(5, TimeUnit.SECONDS);
			Thread.sleep(5000L);

			
		}
			@Test public void LandingPage_AdminSetting_Display_Enable_Clickable() throws InterruptedException{
				
			getObject("user_profile_landing_page").click();
			getObject("Admin_Settings").isDisplayed();
			getObject("Admin_Settings").isEnabled();
			driver.manage().timeouts().implicitlyWait(5, TimeUnit.SECONDS);
			getObject("Admin_Settings").click();
			

			} 
			
		@AfterClass
		     public static void log_out(){
			
			getObject("user_profile_landing_page").click();
			getObject("Log_out").click();
			driver.manage().timeouts().implicitlyWait(5, TimeUnit.SECONDS); 
			
			getObject("submit").isDisplayed();
			getObject("submit").isEnabled();
			String login= getObject("submit").getText(); 
			System.out.println(login);
			driver.close();
			
		}
	

	}



