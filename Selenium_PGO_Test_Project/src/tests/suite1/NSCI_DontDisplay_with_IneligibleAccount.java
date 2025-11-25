package tests.suite1;


import static org.junit.Assert.assertTrue;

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
import org.openqa.selenium.support.ui.Select;

import tests.testBase;
import util.TestUtil;

public class NSCI_DontDisplay_with_IneligibleAccount extends testBase{
	
	@BeforeClass
	public static void beforeTest() throws IOException, Throwable{
		//xlsx file 
		initialize();
		if(TestUtil.isSkip("Patient_Satis_Validation"))
			Assume.assumeTrue(false);
		driver.get(CONFIG.getProperty("testSiteName"));
		
		
	//	TestUtil.takeScreenShot("able to load site" + getCurrentTimeStamp());
		System.out.println("able to load site" + getCurrentTimeStamp());
		// login

		TestUtil.login();
//		TestUtil.doLogin("Kumar.Patel@pg50.com", "Enter123#");
		driver.findElement(By.xpath("//*[@id='account-select']/div[2]/select/option[10]")).click();
		
		getObject("Search_Box").sendKeys("Medical Practice Demo Group");
		getObject("button_Ok_select_Account").click();

		
		driver.manage().timeouts().implicitlyWait(10, TimeUnit.SECONDS);
		
	    CSS_Object("MyDashboardCSS").click();
	    Thread.sleep(5000L);
	//    driver.findElement(By.name("Patient Satisfaction")).click();
	    getObject("NSCI_Navigator").isDisplayed();
	    getObject("NSCI_Navigator").isEnabled();
	    getObject("NSCI_Navigator").click();
	    
	    assertTrue(isElementPresent(By.xpath("//*[@id='static-board-body']/div[1]/div/div/div[1]/div/div/span")));
	
	//	 Thread.sleep(80000L);
		
	}
	

	@Test public void Validate_NSCI_DoesNotDisplay_With_IneligibleAccount() throws InterruptedException{
	
		System.out.println("Account Medical Practice Demo Group has access of Nurse Satisfaction");
		Thread.sleep(5000L);
		
		WebElement element = getObject("accountname_landing");
		JavascriptExecutor executor = (JavascriptExecutor)driver;
		executor.executeScript("arguments[0].click();", element);
		
		Thread.sleep(5000L);
		getObject("Search_Box").sendKeys("Central Health Demo System (50000)");
	//	getObject("Search_Box").sendKeys("Medical Practice Demo Group");
		driver.findElement(By.xpath("//*[@id='account-select']/div[2]/select/option")).click();
		getObject("button_Ok_select_Account").click();
		
		
		driver.manage().timeouts().implicitlyWait(10, TimeUnit.SECONDS);
		Thread.sleep(15000L);
	    CSS_Object("MyDashboardCSS").click();
	    getObject("NSCI_Navigator").isDisplayed();
	    getObject("NSCI_Navigator").isEnabled();
	    
	    String txt=  driver.findElement(By.cssSelector(".nps-text")).getText();
	    
	    driver.findElement(By.cssSelector(".nps-text")).getText().contains("To view Nursing Performance Solution Dashboards, please select a facility level account from the PGO toolbar.");
	   
	   	System.out.println(txt);
	    getObject("NSCI_Navigator").click();
	    Assert.assertTrue(txt.contains("To view Nursing Performance"));
	    Assert.assertTrue(txt.contains("Solution Dashboards, please select"));
	    Assert.assertTrue(txt.contains("a facility level account from the"));
	    Assert.assertTrue(txt.contains("PGO toolbar."));
	    
	    assertTrue(!isElementPresent(By.xpath("//*[@id='static-board-body']/div[1]/div/div/div[1]/div/div/span")));

			}
	
@AfterClass
	
	public static  void Closingbrower(){
		
		driver.close();
	}
		
	}
	

	
