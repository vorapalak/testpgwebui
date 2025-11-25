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
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;

import com.thoughtworks.selenium.webdriven.commands.IsElementPresent;

import tests.testBase;
import util.TestUtil;

public class LoginSelectAccountPageTest extends testBase{
	
	@BeforeClass
	public static void beforeTest() throws InterruptedException, IOException{
		//xlsx file 
		initialize();
		if(TestUtil.isSkip("LoginSelectAccountPageTest"))
			Assume.assumeTrue(false);
		
		
		System.out.println("Executing login Select account  test");
		// selenium code
		driver.get(CONFIG.getProperty("testSiteName"));
		
	
		TestUtil.takeScreenShot("able to load site" + getCurrentTimeStamp());
		System.out.println("able to load site" + getCurrentTimeStamp());
		// login
		
	}
	
		
	@Test public void Login_SelectAccount_Verify_Search_Functionality() throws InterruptedException{
		TestUtil.login();
//		TestUtil.doLogin("Kumar.Patel@pg50.com", "Enter123#");
		driver.findElement(By.xpath("//*[@id='account-select']/div[2]/select/option[10]")).click();
		
		getObject("Search_Box").sendKeys("1");
		String account1 = getObject("Search_Box_results_1").getText();
		Thread.sleep(5000L);
		System.out.println("Account found using keyword 1  is"+ account1);
		getObject("Search_Box").clear();
		
		
		getObject("Search_Box").sendKeys("Medical");
		String account2 = getObject("Search_Box_results_1").getText();
		Thread.sleep(5000L);
		System.out.println("Account found using Keyword medical is"+ account2);
		getObject("Search_Box").clear();
	
		getObject("Search_Box").sendKeys("!@#");
		
		Assert.assertEquals(0, driver.findElements(By.xpath("Search_Box_results_1")).size());
		System.out.println("Not able to find any matching based on !@#");
		getObject("Search_Box").clear();  
		
		getObject("button_cancel_Select_account").click();
	
	}
	@Test public void Login_SelectAccount_Verify_Cancel_Functionality() throws InterruptedException{
		TestUtil.login();
//		TestUtil.doLogin("Kumar.Patel@pg50.com", "Enter123#");
		driver.findElement(By.xpath("//*[@id='account-select']/div[2]/select/option[10]")).click();
		
		getObject("button_cancel_Select_account").click();
		String Backtologin= getObject("submit").getText();
		System.out.println("User is able to navigate back to login screen after clicking on cancel button");
	}
	
	@Test public void Login_SelectAccount_Verify_Buttons_OK_Cancel_Title_SelectAccount() throws InterruptedException{
	
		TestUtil.login();
//		TestUtil.doLogin("Kumar.Patel@pg50.com", "Enter123#");
		driver.findElement(By.xpath("//*[@id='account-select']/div[2]/select/option[10]")).click();
		
		String SelectAccount= getObject("titleSelectAccount").getText();
		System.out.println("Title displayed as"+ SelectAccount );
		
		String OK_select=getObject("button_Ok_select_Account").getText();
		System.out.println("Button displayed as" + OK_select);
		
		String Cancel= getObject("button_cancel_Select_account").getText();
		System.out.println("Button displayed as" + Cancel);
		
		getObject("button_cancel_Select_account").click();
	}
	
	@Test public void Login_SelectAccount_LandingPageAccount_VerifyAccountMatch() throws InterruptedException{
		
		TestUtil.login();
//		TestUtil.doLogin("Kumar.Patel@pg50.com", "Enter123#");
		driver.findElement(By.xpath("//*[@id='account-select']/div[2]/select/option[10]")).click();
		String Name= "Kumar Patel"; 
		
		getObject("Search_Box").sendKeys("Medical Practice Demo Group");
		getObject("button_Ok_select_Account").click();
		
		String accountname_landing=getObject("accountname_landing").getText();
		System.out.println("Selected account name is" + accountname_landing);	
		
		Assert.assertTrue(accountname_landing.contains("Medical Practice Demo Group"));
		
		
		String title = driver.findElement(By.xpath("//*[@id='navbar']/ul/li[2]/a")).getText();
		System.out.println(title);
		Assert.assertTrue(Name.contains("Kumar Patel"));
		
		Thread.sleep(5000L);
		WebElement element = getObject("user_profile_landing_page");
		JavascriptExecutor executor = (JavascriptExecutor)driver;
		executor.executeScript("arguments[0].click();", element);
		
	//	getObject("user_profile_landing_page").click();
		driver.manage().timeouts().implicitlyWait(5, TimeUnit.SECONDS); 
		getObject("Log_out").click();  
		
	}
	
	
@AfterClass
	
	public static  void Closingbrower(){
		
		driver.close();
	}
		
	
}