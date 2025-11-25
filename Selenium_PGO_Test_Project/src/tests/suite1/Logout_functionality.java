	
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
	import org.junit.Test;
	import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;

import tests.testBase;
	import util.TestUtil;
	import org.junit.runner.RunWith;




	public class Logout_functionality extends testBase{
		
		@Before
		public void beforeTest() throws IOException{
		
			initialize();
			if(TestUtil.isSkip("Logout_functionality"))
				Assume.assumeTrue(false);
			driver.get(CONFIG.getProperty("testSiteName"));
		}
		

		@Test
		public void Verify_Logout_Functionality() throws InterruptedException{
			System.out.println("Executing login test");
			// selenium code
		//	driver.get(CONFIG.getProperty("testSiteName"));
			
		
			TestUtil.takeScreenShot("able to load site" + getCurrentTimeStamp());
			System.out.println("able to load site" + getCurrentTimeStamp());
			// login
			
			
		  //getObject("register_link").click();
			
			TestUtil.login();
			driver.findElement(By.xpath("//*[@id='account-select']/div[2]/select/option[10]")).click();
			
			driver.manage().timeouts().implicitlyWait(2, TimeUnit.SECONDS);
			driver.findElement(By.xpath("//*[@id='account-select']/div[3]/input")).click();
			
			
			Thread.sleep(5000L);
			WebElement element = getObject("user_profile_landing_page");
			JavascriptExecutor executor = (JavascriptExecutor)driver;
			executor.executeScript("arguments[0].click();", element);
			

			getObject("Log_out").click();
			driver.manage().timeouts().implicitlyWait(5, TimeUnit.SECONDS); 
			
			getObject("submit").isDisplayed();
			getObject("submit").isEnabled();
			String login= getObject("submit").getText(); 
			System.out.println(login);
			
	
			} 
		@After
		
		public void Closingbrower(){
			
		driver.close();
		}
	}



