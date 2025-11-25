package tests.login.details.QA;



import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

import java.io.IOException;
import java.net.URL;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Random;
import java.util.concurrent.TimeUnit;

import org.junit.Assert;
import org.junit.Assume;
import org.junit.Before;
import org.junit.BeforeClass;
import org.junit.Ignore;
import org.junit.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.remote.RemoteWebDriver;
import org.openqa.selenium.support.pagefactory.ByChained;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.Select;
import org.openqa.selenium.support.ui.WebDriverWait;

import tests.testBase;
import util.TestUtil;

public class editWidget extends testBase{
	
	
	
	@Before	
	public  void UT () {
	    // initialize once here
		
		
			//xlsx file 
			try {
				//read the config file to determine if it is local browser or browser stack
				initialize();
				System.out.println("widget  initiize");
			} catch (IOException e) {
				// TODO Auto-generated catch block
				e.printStackTrace();
			}
			
//			if (driver != null){
			System.out.println(driver.getClass().getName());
			if(TestUtil.isSkip("Create_Delete_Dashboard_Survey_item_comparison"))
				Assume.assumeTrue(false);
			
			
			System.out.println("Executing Landing page verifying properties test");
			// selenium code
			
			
			driver.get(CONFIG.getProperty("testSiteName"));
			
			System.out.println("Yay!!");
			
		
			TestUtil.takeScreenShot("able to load site" + getCurrentTimeStamp());
			System.out.println("able to load site" + getCurrentTimeStamp());
			// login

			TestUtil.login();
//			TestUtil.doLogin("Kumar.Patel@pg50.com", "Enter123#");
			driver.findElement(By.xpath("//*[@id='account-select']/div[2]/select/option[10]")).click();
			
			getObject("Search_Box").sendKeys("Medical Practice Demo Group");
			getObject("button_Ok_select_Account").click();
/*			}
			
			else if (remoteDriver!=null){
				System.out.println("yahoo");
				System.out.println(remoteDriver.getClass().getName());
				//remoteDriver.get("https://www.yahoo.com/");
				
//				if(TestUtil.isSkip("Create_Delete_Dashboard_Survey_item_comparison"))
//					Assume.assumeTrue(false);
				
				
				System.out.println("Executing Landing page verifying properties test");
				// selenium code
				
		//		remoteDriver.get("https://www.yahoo.com/");
				remoteDriver.get(CONFIG.getProperty("testSiteName"));
		
				
			
		//		TestUtil.takeScreenShot("able to load site" + getCurrentTimeStamp());
		//		System.out.println("able to load site" + getCurrentTimeStamp());
				// login

				TestUtil.login();
	//		TestUtil.doLogin("Kumar.Patel@pg50.com", "Enter123#");
				remoteDriver.findElement(By.xpath("//*[@id='account-select']/div[2]/select/option[10]")).click();
				
				getObject("Search_Box").sendKeys("Medical Practice Demo Group");
				getObject("button_Ok_select_Account").click();*/
			};
		
//	}
	


		
	
	@Test public void Edit_Widget_Functionality() throws InterruptedException{

		/*
		for(int i=0; i<=2; i++){ //This loop will be executed 4 times 
			System.out.println("Running Edit Script " +i); 
			*/
		
	    CSS_Object("MyDashboardCSS").click();
	    
	    driver.findElement(By.xpath("//*[@id='side-nav']/ul/li[2]/ul/li[1]/a")).click();
	    driver.findElement(By.name("boardName")).clear();
	    
	    Random rg = new Random();
	  
	    int randomInt = rg.nextInt(10000);
	    System.out.println("Generated : " + randomInt);	    
	    driver.findElement(By.name("boardName")).sendKeys("Createdby_automation " + randomInt); 
	  
	    Thread.sleep(5000L);
	    driver.findElement(By.xpath("//*[@id='board-form']/div/input")).sendKeys(Keys.ENTER);
	    String Dashboard_created= getObject("Dashboard_created").getText();
	    System.out.println(Dashboard_created);
	    Assert.assertTrue(Dashboard_created.contains("Congratulations! You've created your new Dashboard. You can now add widgets to customize your dashboard."));
	    Thread.sleep(5000L);    
	    
	    getObject("AddaWidjet").click();
	    Thread.sleep(5000L);
	    
	    driver.findElement(By.xpath("//*[@id='screen-type']/div[2]/div[5]/div/div/div[2]/p")).click();    //Summary data table widget 

	    new Select(driver.findElement(By.xpath("//div[@id='screen-name']/div[2]/div[2]/div/select"))).selectByVisibleText("Medical Practice");	    
	    Thread.sleep(5000L);
	    getObject("Next_Apply_name_serviceline").click();
	    Thread.sleep(5000L);
	    
	    driver.findElement(By.xpath("//*[@id='screen-survey-item']/div[1]/div[2]/div/div[1]/div/div[1]/span/a")).click();    // Select all (PG survey item)
	    Thread.sleep(5000L);
	    driver.findElement(By.xpath("//*[@id='screen-survey-item']/div[1]/div[2]/div/div[2]/div/div[1]/span/a")).click();   // Select all CAHPHS Survey item 
	    Thread.sleep(5000L);
	    driver.findElement(By.xpath("//*[@id='screen-survey-item']/div[2]/div/div/div/div/div[2]/button[2]")).click();
	  
	    Thread.sleep(5000L);
	    getObject("Select_timeframe").click();
	    Thread.sleep(5000L);
	    getObject("Select_timeframe").click();
	    Thread.sleep(5000L);
	    getObject("Select_timeframe").click();
	    Thread.sleep(5000L);
	    new Select(driver.findElement(By.xpath("//*[@id='mySelect']"))).selectByVisibleText("Last Month (last completed month)");   
	    Thread.sleep(5000L);
	    driver.findElement(By.cssSelector("button.btn.btn-success")).click();
	    driver.findElement(By.xpath("//*[@id='screen-date']/div[1]/div[2]/div[2]/div/div[2]/div[2]/div/div[3]/div/div/button[2]")).click();    // Apply button on timeframe
	    Thread.sleep(5000L);
 
	    driver.findElement(By.xpath("//*[@id='screen-date']/div[2]/div/div/div/div/div[2]/button[2]")).click();   // next button date type and Date range 
	    Thread.sleep(5000L);
    
	    driver.findElement(By.xpath("//*[@id='screen-metrics']/div[2]/div/div/div/div/div[2]/button[2]")).click();
	    Thread.sleep(5000L);
	    
	    ///  Need to add edit steps here 
	    
	    
	    driver.findElement(By.xpath("//a[@id='dropdownMenu1']/i")).click();
		driver.findElement(By.linkText("Edit Widget")).click();
		
		System.out.println("able to click on edit");
		TestUtil.takeScreenShot("Editing Widget" + getCurrentTimeStamp());
		
		
		
		
		 new Select(driver.findElement(By.xpath("//div[@id='screen-name']/div[2]/div[2]/div/select"))).selectByVisibleText("Medical Practice");
				
		Thread.sleep(2000L);
	    driver.findElement(By.xpath("//div[@id='screen-name']/div[3]/div/div/div/div/div[2]/button[2]")).click();    // name and service next 
	    driver.manage().timeouts().implicitlyWait(3, TimeUnit.SECONDS);
	    
	   
	    
	//    driver.findElement(By.xpath("//*[@id='screen-survey-item']/div[1]/div[2]/div/div[1]/div/div[2]/ul/li[2]/div/div[2]/ul/li[1]/div/div[1]/span[2]/span/input")).click();
	    

	    
	    driver.findElement(By.xpath("//*[@id='screen-survey-item']/div[2]/div/div/div/div/div[2]/button[2]")).click(); // next sin
	    driver.manage().timeouts().implicitlyWait(3, TimeUnit.SECONDS);
	    
	    
	    
	//    driver.findElement(By.xpath("//*[@id='screen-date']/div[2]/div/div/div/div/div[2]/button[2]")).click();
	    
	    driver.manage().timeouts().implicitlyWait(3, TimeUnit.SECONDS);
	    driver.findElement(By.xpath("//*[@id='screen-date']/div[2]/div/div/div/div/div[2]/button[2]")).click();
	    
	    
	    
	    driver.manage().timeouts().implicitlyWait(3, TimeUnit.SECONDS);
//	    driver.findElement(By.xpath("//*[@id='screen-metrics']/div[2]/div/div/div/div/div[2]/button[2]")).click();
	    Thread.sleep(2000L);
	    
//	    driver.findElement(By.xpath("//*[@id='wizard-breakout-comparison']/div/div[2]/div/div/div/div/div[2]/button[2]")).click();
	    Thread.sleep(2000L);
	    TestUtil.takeScreenShot("able to edit widget" + getCurrentTimeStamp());
/*	    
	    String value2 = driver.findElement(By.xpath("//*[@id='widget-metadata']/div/div[1]/div[2]")).getText();
	    System.out.println(value2);
	    driver.manage().timeouts().implicitlyWait(3, TimeUnit.SECONDS);
*/
	    
	    
    

	    getObject("landing_Edit_link").click();
	    Thread.sleep(5000L);
	    driver.findElement(By.xpath("//*[@id='board-toolbar']/div/ul/li/a")).click();
	    Thread.sleep(5000L);
	    driver.findElement(By.xpath("html/body/div[1]/div/div/div[3]/button[2]")).click();
	    String Dashboard_Deleted= getObject("Dashboard_Deleted").getText();
	    System.out.println(Dashboard_Deleted);
	    Assert.assertTrue(Dashboard_Deleted.contains("Dashboard has been successfully deleted"));
	    
	}
	
	
		 
	}


