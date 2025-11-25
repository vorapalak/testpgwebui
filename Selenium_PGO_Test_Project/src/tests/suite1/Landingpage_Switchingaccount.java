	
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
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import tests.testBase;
	import util.TestUtil;
	import org.junit.runner.RunWith;




	public class Landingpage_Switchingaccount extends testBase{
		
		@Before
		public void beforeTest() throws IOException{
		
			initialize();
			if(TestUtil.isSkip("Landingpage_Switchingaccount"))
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
			
			
		}
		

		@Test
		public void LandingPage_Verify_SwitchingAccount() throws InterruptedException{

	
			WebDriverWait wait = new WebDriverWait(driver, 30);
			wait.until(ExpectedConditions.elementToBeClickable(getObject("accountname_landing")));
	
			WebElement Account_name = driver.findElement(By.id("navbar"));
			String accountname_landing = getObject("accountname_landing").getText();
			System.out.println(accountname_landing);
			

			
			WebElement element = getObject("accountname_landing");
			JavascriptExecutor executor = (JavascriptExecutor)driver;
			executor.executeScript("arguments[0].click();", element);
			
			
	//		driver.findElement(By.xpath("//*[@id='navbar']/ul/li[1]/a/i[2]")).click();
	//		driver.findElement(By.xpath("html/body/div[3]/div[1]/header/div/div/div[2]/div/ul/li[1]/a")).click();
	//		HoverAndClick(driver, Account_name, Account_name);
			
			
		   Thread.sleep(3000);
	//	    driver.findElement(By.cssSelector("a.ng-binding")).click();
	//	    driver.findElement(By.name("Medical Practice Demo Group (50009")).sendKeys(Keys.RETURN);
	//	    getObject("accountname_landing").click();
	//		driver.findElement(By.xpath("//*[@id='navbar']/ul/li[1]/a")).click();
			driver.manage().timeouts().implicitlyWait(5, TimeUnit.SECONDS); 
			
			getObject("Central_Genral_2_50002").click();
			driver.manage().timeouts().implicitlyWait(2, TimeUnit.SECONDS);
			driver.findElement(By.xpath("//*[@id='account-select']/div[3]/input")).click();
			
	//		getObject("accountname_landing").click();
	//		String accountname2_landing = getObject("accountname_landing").getText();
			System.out.println(accountname_landing);	
			System.out.println("Account have been swtiched successfully");
	
			} 
		@AfterClass
		
		public static  void Closingbrower(){
			
			driver.close();
		}
			
	}



