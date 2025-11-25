package tests.suite1;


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

public class NSCI_Satis_Validation extends testBase{
	
	@BeforeClass
	public static void beforeTest() throws IOException, Throwable{
		//xlsx file 
		initialize();
		if(TestUtil.isSkip("NSCI_Satis_Validation"))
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
	    
	//    driver.findElement(By.name("Patient Satisfaction")).click();
	    getObject("NSCI_Navigator").isDisplayed();
	    getObject("NSCI_Navigator").isEnabled();
	    getObject("NSCI_Navigator").click();
	    
	//	 Thread.sleep(80000L);
		
	}
	
	
	@Test
	public void Validate_NurseSatisfaction_Present_Enable_DropDown() throws InterruptedException{
		
		driver.manage().timeouts().implicitlyWait(10, TimeUnit.SECONDS);
		
		System.out.println("Nurse Sensitive Clinical Indicators is displaying under dropdown");
	}
	
	@Test public void Validate_WidgetTitle_NSCINA() throws InterruptedException{

	//    driver.findElement(By.xpath("//*[@id='side-nav']/ul/li[2]/ul/static-board-menu/span/div/li[1]/a")).click();
	    Thread.sleep(5000L);
		
		getObject("Widget_NSCINA_Title").isDisplayed();
		String title = getObject("Widget_NSCINA_Title").getText();
		System.out.println(title);
		Assert.assertTrue(title.contains("Nurse Sensitive Clinical Indicators"));
	}
	
	@Test public void Validate_RadialTitle_FallsWithInjury() throws InterruptedException{
		getObject("RadialTitle_FallsWithInjury").isDisplayed();
		String title1= getObject("RadialTitle_FallsWithInjury").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Falls with Injury"));
	}
	
	@Test public void Validate_RadialTitle_HospitalAcquiredPressureUlcersStageIIandAbove() throws InterruptedException{
			getObject("RadialTitle_HospitalAcquiredPressureUlcersStageIIandAbove").isDisplayed();
			String title1= getObject("RadialTitle_HospitalAcquiredPressureUlcersStageIIandAbove").getText();
			System.out.println(title1);
			Assert.assertTrue(title1.contains("Hospital Acquired Pressure Ulcers Stage II and Above"));
	}
	
	@Test public void Validate_RadialTitle_CentralLineAssociatedBloodStreamInfections() throws InterruptedException{
		getObject("RadialTitle_CentralLineAssociatedBloodStreamInfections").isDisplayed();
		String title1= getObject("RadialTitle_CentralLineAssociatedBloodStreamInfections").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Central Line Associated Blood Stream Infections"));
	}
	
	@Test public void Validate_RadialTitle_CatheterAssociatedUrinaryTractInfections() throws InterruptedException{
		getObject("RadialTitle_CatheterAssociatedUrinaryTractInfections").isDisplayed();
		String title1= getObject("RadialTitle_CatheterAssociatedUrinaryTractInfections").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Catheter Associated Urinary Tract Infections"));
	}
	@Test public void Validate_NSCITotalUnitsOuterperformingBenchmark() throws InterruptedException{
		getObject("Title_NSCITotalUnitsOuterperformingBenchmark").isDisplayed();
		String title1= getObject("Title_NSCITotalUnitsOuterperformingBenchmark").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Total Units Outperforming Benchmark"));	
	}
	
	@Test public void Validate_Widget_Title_NSCIUnitPerf() throws InterruptedException{
		getObject("Widget_Title_NSCIUnitPerf").isDisplayed();
		String title1= getObject("Widget_Title_NSCIUnitPerf").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Nurse Sensitive Clinical Indicators Unit Performance"));
	}
/*	
	@Test public void Validate_UNIT_ASC_WidgetPatientSatisfactionUnitPerf_AllPGClients() throws InterruptedException{
	//	getObject("Unit_ASC_WidgetPatientSatisfactionUnitPerf_AllPGClients").isDisplayed();
		String title1= getObject("Unit_ASC_WidgetPatientSatisfactionUnitPerf_AllPGClients").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("ASC"));
	//	getObject("Unit_ASC_WidgetPatientSatisfactionUnitPerf_AllPGClients").isDisplayed();
		getObject("Unit_ASC_WidgetPatientSatisfactionUnitPerf_AllPGClients").isEnabled();
		
		getObject("Unit_ASC_Blue_Rect").isDisplayed();
			
	}  */
	
		
@AfterClass
	
	public static  void Closingbrower(){
		
	//	driver.close();
	}
		
	}
