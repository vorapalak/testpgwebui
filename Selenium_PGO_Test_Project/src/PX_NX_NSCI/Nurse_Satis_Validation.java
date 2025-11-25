package PX_NX_NSCI;


import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.concurrent.TimeUnit;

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

public class Nurse_Satis_Validation extends testBase{
	
	@BeforeClass
	public static void beforeTest() throws IOException, Throwable{
		//xlsx file 
		initialize();
		if(TestUtil.isSkip("Nurse_Satis_Validation"))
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
	    getObject("NX_Navigator").isDisplayed();
	    getObject("NX_Navigator").isEnabled();
	    getObject("NX_Navigator").click();
	    
	//	 Thread.sleep(80000L);
		
	}
	
	
	@Test
	public void Validate_NurseSatisfaction_Present_Enable_DropDown() throws InterruptedException{
		
		driver.manage().timeouts().implicitlyWait(10, TimeUnit.SECONDS);
		
		System.out.println("Nurse Satisfaction displays under dropdown");
	}
	
	@Test public void Validate_WidgetTitle_NurseSatisfactionNA() throws InterruptedException{

	//    driver.findElement(By.xpath("//*[@id='side-nav']/ul/li[2]/ul/static-board-menu/span/div/li[1]/a")).click();
	    Thread.sleep(5000L);
		
		getObject("Widget_NurseSatisfactionNA_Title").isDisplayed();
		String title = getObject("Widget_NurseSatisfactionNA_Title").getText();
		System.out.println(title);
		Assert.assertTrue(title.contains("Nurse Satisfaction"));
	}
	
	@Test public void Validate_RadialTitle_ProfessionalDevelopment() throws InterruptedException{
		getObject("Radial_Professional_Development_Title").isDisplayed();
		String title1= getObject("Radial_Professional_Development_Title").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Professional Development"));
	}

	@Test public void Validate_RadialTitle_LeadershipAccessAndResponsiveness() throws InterruptedException{
			getObject("RadialTitle_LeadershipAccessAndResponsiveness").isDisplayed();
			String title1= getObject("RadialTitle_LeadershipAccessAndResponsiveness").getText();
			System.out.println(title1);
			Assert.assertTrue(title1.contains("Leadership Access and Responsiveness"));
	}
	
	@Test public void Validate_RadialTitle_Autonomy() throws InterruptedException{
		getObject("Radial_Title_Autonomy").isDisplayed();
		String title1= getObject("Radial_Title_Autonomy").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Autonomy"));
	}
	
	@Test public void Validate_RadialTitle_AdequacyOfResourcesStaffing() throws InterruptedException{
		getObject("RadialTitle_AdequacyOfResourcesStaffing").isDisplayed();
		String title1= getObject("RadialTitle_AdequacyOfResourcesStaffing").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Adequacy of Resources & Staffing"));
	}

	@Test public void Validate_RadialTitle_FundamentalsOfQualityNursingCare() throws InterruptedException{
		getObject("RadialTitle_FundamentalsOfQualityNursingCare").isDisplayed();
		String title1= getObject("RadialTitle_FundamentalsOfQualityNursingCare").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Fundamentals of Quality Nursing Care"));
	}
	
	@Test public void Validate_RadialTitle_RNtoRNTeamworkAndCollaboration() throws InterruptedException{
		getObject("RadialTitle_RNtoRNTeamworkAndCollaboration").isDisplayed();
		String title1= getObject("RadialTitle_RNtoRNTeamworkAndCollaboration").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("RN to RN Teamwork and Collaboration"));
	}
	
	@Test public void Validate_RadialTitle_InterprofessionalRelationships() throws InterruptedException{
		getObject("RadialTitle_InterprofessionalRelationships").isDisplayed();
		String title1= getObject("RadialTitle_InterprofessionalRelationships").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Interprofessional Relationships"));
	}


	@Test public void Validate_NXTotalUnitsOuterperformingBenchmark() throws InterruptedException{
		getObject("Title_NXTotalUnitsOuterperformingBenchmark").isDisplayed();
		String title1= getObject("Title_NXTotalUnitsOuterperformingBenchmark").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Total Units Outperforming Benchmark"));	
	}
	
	@Test public void Validate_Widget_Title_NurseSatisfactionUnitPerf() throws InterruptedException{
		getObject("Widget_Title_NurseSatisfactionUnitPerf").isDisplayed();
		String title1= getObject("Widget_Title_NurseSatisfactionUnitPerf").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Nurse Satisfaction Unit Performance"));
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
	
		

	}
