package tests.suite1;  //LoginSelectAccountPageTest



import static org.junit.Assert.assertEquals;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Random;
import java.util.concurrent.TimeUnit;

import org.junit.After;
import org.junit.AfterClass;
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
import org.openqa.selenium.firefox.FirefoxDriver;
import org.openqa.selenium.support.ui.Select;

import com.thoughtworks.selenium.webdriven.commands.IsElementPresent;

import tests.testBase;
import util.TestUtil;

public class Create_Delete_widget_ScorecardTileWidget extends testBase{

	
	
	
	@Before	
	public void UT () {
	    // initialize once here
		
		
			//xlsx file 
			try {
				initialize();
			} catch (IOException e) {
				// TODO Auto-generated catch block
				e.printStackTrace();
			}
			if(TestUtil.isSkip("Create_Delete_Dashboard_Survey_item_comparison"))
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


	
	
	@Test public void CreateDashboard_ScorecardTileWidget() throws InterruptedException{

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
	    
	    driver.findElement(By.xpath("//*[@id='screen-type']/div[2]/div[3]/div/div/div[2]/p")).click();    //Score card tile widjet

	    new Select(driver.findElement(By.xpath("//div[@id='screen-name']/div[2]/div[2]/div/select"))).selectByVisibleText("Medical Practice");	    
	    Thread.sleep(5000L);
	    getObject("Next_Apply_name_serviceline").click();
	    Thread.sleep(5000L);
	    
	    driver.findElement(By.xpath("//*[@id='screen-survey-item']/div[1]/div[2]/div/div[1]/div/div[2]/ul/li[1]/div/div[1]/span[2]/span/input")).click();    // checkbox overall (PG survey item)
	    Thread.sleep(5000L);
	    driver.findElement(By.xpath("//*[@id='screen-survey-item']/div[2]/div/div/div/div/div[2]/button[2]")).click();
	    
	  
	    Thread.sleep(5000L);
	    getObject("Select_timeframe").click();
	    Thread.sleep(5000L);
	    new Select(driver.findElement(By.xpath("//*[@id='mySelect']"))).selectByVisibleText("Last Month (last completed month)");   
	    Thread.sleep(5000L);
	    driver.findElement(By.cssSelector("button.btn.btn-success")).click();
	    Thread.sleep(5000L);
//	    driver.findElement(By.xpath("//*[@id='screen-date']/div[1]/div[2]/div[2]/div/div[2]/div[2]/div/div[3]/div/div/button[2]")).click();    // Apply button on timeframe
	    Thread.sleep(5000L);
//	    driver.findElement(By.xpath("//*[@id='screen-date']/div[1]/div[2]/div[2]/div/div[2]/div[2]/div/div[3]/div/div/button[2]")).click(); 
	    driver.findElement(By.xpath("//*[@id='screen-date']/div[2]/div/div/div/div/div[2]/button[2]")).click();   // next button date type and Date range 
	    Thread.sleep(5000L);
      
	    if (driver.findElement(By.xpath("//*[@id='screen-metrics']/div[2]/div/div/div/div/div[2]/button[2]")).isDisplayed()==true) {
	    	
	    	WebElement element = driver.findElement(By.xpath("//*[@id='screen-metrics']/div[2]/div/div/div/div/div[2]/button[2]"));
			JavascriptExecutor executor = (JavascriptExecutor)driver;
			executor.executeScript("arguments[0].click();", element);
	    	
	    	
	    	
	//    	driver.findElement(By.xpath("//*[@id='screen-metrics']/div[2]/div/div/div/div/div[2]/button[2]")).click();
	    }else {
	    	System.out.println("Need to skip click steps");
	    }
	    	
	
//	    driver.findElement(By.xpath("//*[@id='screen-metrics']/div[2]/div/div/div/div/div[2]/button[2]")).click();
	    Thread.sleep(5000L);
//	    driver.findElement(By.xpath("//*[@id='screen-visualizations']/div[3]/div/div/div/div/div[2]/button[2]")).click();
	    getObject("landing_Edit_link").click();
	    Thread.sleep(5000L);
	    driver.findElement(By.xpath("//*[@id='board-toolbar']/div/ul/li/a")).click();
	    Thread.sleep(5000L);
	    driver.findElement(By.xpath("html/body/div[1]/div/div/div[3]/button[2]")).click();
	    Thread.sleep(5000L);
	    String Dashboard_Deleted= getObject("Dashboard_Deleted").getText();
	    System.out.println(Dashboard_Deleted);
	    Assert.assertTrue(Dashboard_Deleted.contains("Dashboard has been successfully deleted"));
	    
	}
	

	@AfterClass
	
	public static  void Closingbrower(){
		
		driver.close();

	}

}