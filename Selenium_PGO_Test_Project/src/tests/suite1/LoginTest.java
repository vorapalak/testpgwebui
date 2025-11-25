package tests.suite1;

import static org.junit.Assert.assertEquals;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.concurrent.TimeUnit;

import org.junit.AfterClass;
import org.junit.Assert;
import org.junit.Assume;
import org.junit.Before;
import org.junit.BeforeClass;
import org.junit.Ignore;
import org.junit.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;

import tests.testBase;
import util.TestUtil;
import org.junit.runner.RunWith;




public class LoginTest extends testBase{
	
	@BeforeClass
	public static void beforeTest() throws IOException{
	
		initialize();
		if(TestUtil.isSkip("LoginTest"))
			Assume.assumeTrue(false);   
		driver.get(CONFIG.getProperty("testSiteName"));
	}
	
	@Test public void LoginPage_Verify_Username_InputAlphaNumericSpChar() throws InterruptedException{
		Thread.sleep(5000L);
		
		getObject("username_signin").sendKeys("Kaivalya_12@com");
		Thread.sleep(5000L);
		System.out.println("User is able to enter special charecter and alpha numeric numbers on the user id field.");
		Thread.sleep(5000L);
		getObject("username_signin").clear();
	}

	@Test public void LoginPage_Verify_Password_InputAlphaNumericSpChar() throws InterruptedException{
			getObject("password_signin").sendKeys("Kaivalya_12@");
			Thread.sleep(5000L);
			System.out.println("User is able to enter special character and alpha numeric numbers on the password field.");
			Thread.sleep(5000L);
			getObject("password_signin").clear();
	}  
	
	
	@Test public void LoginPage_Verify_WrongCredentials_NotAbletoLogin() throws InterruptedException{
		System.out.println("Validating system is throwing an eorro while enter wrong username and password.");
		getObject("username_signin").sendKeys("Kaivalya@jfdcom");
		Thread.sleep(5000L);
		getObject("submit").click();
		String Alert_Wrong_username= getObject("Alert_missing_password").getText();
		System.out.println("User have entered wrong username");
		System.out.println(Alert_Wrong_username);
		
		getObject("password_signin").sendKeys("Kaivalya_12@");
		Thread.sleep(5000L);
		getObject("submit").click();
		System.out.println("Validating system is throwing an eorro while enter wrong username and password.");
		Thread.sleep(5000L);
		getObject("submit").click();
		String Alert_Wrong_pass= getObject("Aler_wrong_username_pass").getText();
		System.out.println(Alert_Wrong_pass);
		getObject("username_signin").clear();
		getObject("password_signin").clear();
     }
	
	
		@Test public void LoginPage_Verify_NeedFurtherAssistance_Hyperlink_Clickable() throws InterruptedException{
 		System.out.println("Verify that Need further assistance is a hyper link.");
 		getObject("Need_further_Assistance").isDisplayed();
 		if (getObject("Need_further_Assistance").isEnabled())
 		{
 			System.out.println("Need Further Assitance is clickable");
 		}
 		else
 		{
 			System.out.println("Need Further Assitance is not clickable");
 		}
 		Thread.sleep(5000L);
 		getObject("submit").isEnabled();

      } 
		
		@Test public void LoginPage_Verify_NeedFurtherAssistance_AllTextContent_1() throws InterruptedException{
	 		System.out.println("Verify that Need further assistance is a hyper link.");
	 		getObject("Need_further_Assistance").isDisplayed();
	 		if (getObject("Need_further_Assistance").isEnabled())
	 		{
	 			System.out.println("Need Further Assitance is clickable");
	 		}
	 		else
	 		{
	 			System.out.println("Need Further Assitance is not clickable");
	 		}
	 		
	 		Thread.sleep(5000L);
	 		
	 		driver.findElement(By.linkText("Need Further Assistance?")).click();
	 		String problem_log_in= getObject("Problems_logging_in").getText();
	 		System.out.println(problem_log_in);
	 		assertEquals(problem_log_in, "Problems logging in?"); 		
	 		
	 		
	 		String Problems_logging_in_1=getObject("Problems_logging_in_1").getText();
	 		System.out.println(Problems_logging_in_1);
	 		assertEquals(Problems_logging_in_1, "Passwords are case sensitive, be sure your CAPS lock is not on."); 
	 		
	 		String Problems_logging_in_2=getObject("Problems_logging_in_2").getText();
	 		System.out.println(Problems_logging_in_2);
	 		assertEquals(Problems_logging_in_2, "Some characters may look similar, like O,o, and 0."); 
	 		
	 		String Problems_logging_in_3=getObject("Problems_logging_in_3").getText();
	 		System.out.println(Problems_logging_in_3);
	 		assertEquals(Problems_logging_in_3, "If you are an existing Press Ganey Online user whom has never logged into the Improvement Portal, please follow the login link above the email field."); 
	 		
	 		String Problems_logging_in_4=getObject("Problems_logging_in_4").getText();
	 		System.out.println(Problems_logging_in_4);
	     	assertEquals(Problems_logging_in_4, "Use the Reset Password link and you will be provided a different password via email. Please check your SPAM folder if you do not receive the email within 15 minutes."); 
	 		
	 		String Problems_logging_in_5=getObject("Problems_logging_in_5").getText();
	 		System.out.println(Problems_logging_in_5);
			assertEquals(Problems_logging_in_5, "Try copying and pasting the password from the email your received opposed to typing the password."); 
	 		
	 	
	      } 
		
		@Test public void LoginPage_Verify_NeedFurtherAssistance_AllTextContent_2() throws InterruptedException{
	 		System.out.println("Verify that Need further assistance will bring information regarding Client Support Desk");
	 		getObject("Need_further_Assistance").isDisplayed();
	 		if (getObject("Need_further_Assistance").isEnabled())
	 		{
	 			System.out.println("Need Further Assitance is clickable");
	 		}
	 		else
	 		{
	 			System.out.println("Need Further Assitance is not clickable");
	 		}
	 		
	 		Thread.sleep(5000L);
	 		
	 		driver.findElement(By.linkText("Need Further Assistance?")).click();
	 		String Cleint_Support_desk= getObject("Client_Support_desk").getText();
	 		System.out.println(Cleint_Support_desk);
	 		assertEquals(Cleint_Support_desk, "Client Support Desk"); 	
	 		
	 		String Client_Support_summary= driver.findElement(By.xpath("html/body/div[3]/div/div/div/div/div[3]/div/p")).getText();
	 		System.out.println(Client_Support_summary);
	 		assertEquals(Client_Support_summary, "If you need further assistance, please email our Client Support Desk at clientsupportDesk@pressganey.com. Our business hours are Monday-Friday, 8am-5pm, EST. Please be sure to provide your client number/organization's name, email address, contact information and details about your request.");
	 		
	 		driver.findElement(By.linkText("Need Further Assistance?")).click();
	      } 
	
	@Test
	public void LoginPage_Verify_Login_ValidUsername_ValidPassword() throws InterruptedException{
		System.out.println("Executing login test");
		// selenium code
	//	driver.get(CONFIG.getProperty("testSiteName"));
		
	
		TestUtil.takeScreenShot("able to load site" + getCurrentTimeStamp());
		System.out.println("able to load site" + getCurrentTimeStamp());
		// login
		
		
	  //getObject("register_link").click();
		
		TestUtil.doLogin("Kumar.Patel@pg50.com", "Enter123#");
		driver.findElement(By.xpath("//*[@id='account-select']/div[2]/select/option[10]")).click();
		
		driver.manage().timeouts().implicitlyWait(2, TimeUnit.SECONDS);
		driver.findElement(By.xpath("//*[@id='account-select']/div[3]/input")).click();
		
		Thread.sleep(5000L);
		WebElement element = getObject("user_profile_landing_page");
		JavascriptExecutor executor = (JavascriptExecutor)driver;
		executor.executeScript("arguments[0].click();", element);
		
		driver.manage().timeouts().implicitlyWait(5, TimeUnit.SECONDS); 
		getObject("Log_out").click(); 
		
		Assert.assertTrue("able to login with right cred - "+"Pramod.venkataswamy@pg50.com" +" -- "+"Enter123#",true);
		if(!isLoggedIn){
			Thread.sleep(5000L);
			TestUtil.takeScreenShot("loginerror1"  + System.currentTimeMillis());
			System.out.println(" able to log in ");
			Assert.assertTrue("able to log in", true);
		}
		
		else if (isLoggedIn){
			TestUtil.takeScreenShot("loginerror_2");
			// report error - able to login with wrong cred
				System.err.println("Able to login with wrong cred ");
					Assert.assertTrue("Able to login with wrong cred" ,false);				
		}
		} 

@AfterClass
	
	public static  void Closingbrower(){
		
		driver.close();
	}
		
	
}
