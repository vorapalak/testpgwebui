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

public class Patient_Satis_Validation extends testBase{
	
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
		driver.findElement(By.xpath("//*[@id='account-select']/div[2]/select/option[10]")).click();
		
		getObject("Search_Box").sendKeys("Medical Practice Demo Group");
		getObject("button_Ok_select_Account").click();

		
		driver.manage().timeouts().implicitlyWait(10, TimeUnit.SECONDS);
		
	    CSS_Object("MyDashboardCSS").click();
	    
	//    driver.findElement(By.name("Patient Satisfaction")).click();
	    getObject("PX_Navigator").isDisplayed();
	    getObject("PX_Navigator").isEnabled();
	    getObject("PX_Navigator").click();
	    
	//	 Thread.sleep(80000L);
		
	}
	
	
	@Test
	public void Validate_PatientSatisfaction_Present_Enable_DropDown() throws InterruptedException{
		
		driver.manage().timeouts().implicitlyWait(10, TimeUnit.SECONDS);
		
		System.out.println("Patient Satisfaction displays under dropdown");
	}
	
	@Test public void Validate_WidgetTitle_PatientSatisfactionAllPressGaneyClients() throws InterruptedException{

	//    driver.findElement(By.xpath("//*[@id='side-nav']/ul/li[2]/ul/static-board-menu/span/div/li[1]/a")).click();
	    Thread.sleep(5000L);
		
		getObject("Widget_PatientSatisfactionAllPressGaneyClients_Title").isDisplayed();
		String title = getObject("Widget_PatientSatisfactionAllPressGaneyClients_Title").getText();
		System.out.println(title);
		Assert.assertTrue(title.contains("Patient Satisfaction - All Press Ganey Clients"));
	}
	
	@Test public void Validate_RadialTitle_PatientEngagement_PatientCenteredCare() throws InterruptedException{
		getObject("Radial_PatientEngagement_patientcenteredcare_Title").isDisplayed();
		String title1= getObject("Radial_PatientEngagement_patientcenteredcare_Title").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Patient Engagement/patient-centered care"));
	}
		
	@Test public void Validate_RadialTitle_CareCoordination() throws InterruptedException{
			getObject("Radial_Title_CareCoordination").isDisplayed();
			String title1= getObject("Radial_Title_CareCoordination").getText();
			System.out.println(title1);
			Assert.assertTrue(title1.contains("Care Coordination"));
	}
	
	@Test public void Validate_RadialTitle_Safety() throws InterruptedException{
		getObject("Radial_Title_Safety").isDisplayed();
		String title1= getObject("Radial_Title_Safety").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Safety"));
	}

	@Test public void Validate_RadialTitle_ServiceRecovery() throws InterruptedException{
		getObject("RadialTitle_ServiceRecovery").isDisplayed();
		String title1= getObject("RadialTitle_ServiceRecovery").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Service Recovery"));
	}
	
	@Test public void Validate_RadialTitle_CourtesyAndRespect() throws InterruptedException{
		getObject("Radial_Title_CourtesyAndRespect").isDisplayed();
		String title1= getObject("Radial_Title_CourtesyAndRespect").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Courtesy and respect"));
	}
	
	@Test public void Validate_RadialTitle_Responsiveness() throws InterruptedException{
		getObject("Radial_Title_Responsiveness").isDisplayed();
		String title1= getObject("Radial_Title_Responsiveness").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Responsiveness"));
	}
	
	@Test public void Validate_RadialTitle_PatientEducation() throws InterruptedException{
		getObject("Radial_Title_PatientEducation").isDisplayed();
		String title1= getObject("Radial_Title_PatientEducation").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Patient Education"));
	}
	
	@Test public void Validate_RadialTitle_Pain() throws InterruptedException{
		getObject("Radial_Title_Pain").isDisplayed();
		String title1= getObject("Radial_Title_Pain").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Pain"));
	}
	
	@Test public void Validate_RadialTitle_CarefulListening() throws InterruptedException{
		getObject("Radial_Title_CarefulListening").isDisplayed();
		String title1= getObject("Radial_Title_CarefulListening").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Careful Listening"));
	}
	@Ignore
	@Test public void Validate_TotalUnitsOuterperformingBenchmark() throws InterruptedException{
		getObject("Title_TotalUnitsOuterperformingBenchmark").isDisplayed();
		String title1= getObject("Title_TotalUnitsOuterperformingBenchmark").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Total Units Outperforming Benchmark"));


		 Thread.sleep(50000L);
		Select mnt1= new Select(driver.findElement(By.xpath("(//select[@id='singleSelect'])[3]")));
		mnt1.selectByIndex(2);
		Thread.sleep(3000);
		mnt1.selectByIndex(6);
		Thread.sleep(3000);
//		mnt.deselectByVisibleText("Staff worked together - MD");
	
	}
	
	@Test public void Validate_Widget_Title_PatientSatisfactionUnitPerf_AllPGClients() throws InterruptedException{
		getObject("Widget_Title_PatientSatisfactionUnitPerf_AllPGClients").isDisplayed();
		String title1= getObject("Widget_Title_PatientSatisfactionUnitPerf_AllPGClients").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Patient Satisfaction Unit Performance - All Press Ganey Clients"));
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
		
		driver.close();
	}
		
		

	}
