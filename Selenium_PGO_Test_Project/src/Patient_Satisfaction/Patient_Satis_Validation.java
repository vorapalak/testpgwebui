package Patient_Satisfaction;


import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.concurrent.TimeUnit;

import org.junit.Assert;
import org.junit.Assume;
import org.junit.Before;
import org.junit.BeforeClass;
import org.junit.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.support.ui.Select;

import tests.testBase;
import util.TestUtil;

public class Patient_Satis_Validation extends testBase{
	
	@Before
	public void beforeTest() throws IOException{
		//xlsx file 
		initialize();
		if(TestUtil.isSkip("Patient_Satis_Validation"))
			Assume.assumeTrue(false);
		driver.get(CONFIG.getProperty("testSiteName"));
		
		
	//	TestUtil.takeScreenShot("able to load site" + getCurrentTimeStamp());
		System.out.println("able to load site" + getCurrentTimeStamp());
		// login

		try {
			TestUtil.doLogin("kumar.patel@1916.com", "Enter123#");
		} catch (InterruptedException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}

		
		driver.manage().timeouts().implicitlyWait(10, TimeUnit.SECONDS);
		
	}
	
	
	@Test
	public void Validate_PX_present_enable() throws InterruptedException{
		
		driver.manage().timeouts().implicitlyWait(10, TimeUnit.SECONDS);

		
	    CSS_Object("MyDashboardCSS").click();
	    
	//    driver.findElement(By.name("Patient Satisfaction")).click();
	    getObject("PX_Navigator").isDisplayed();
	    getObject("PX_Navigator").isEnabled();
	    getObject("PX_Navigator").click();
	//    driver.findElement(By.xpath("//*[@id='side-nav']/ul/li[2]/ul/static-board-menu/span/div/li[1]/a")).click();
	    Thread.sleep(5000L);
		
		getObject("Widget_PatientSatisfactionAllPressGaneyClients_Title").isDisplayed();
		String title = getObject("Widget_PatientSatisfactionAllPressGaneyClients_Title").getText();
		System.out.println(title);
		Assert.assertTrue(title.contains("Patient Satisfaction - All Press Ganey Clients"));
		
		getObject("Radial_PatientEngagement_patientcenteredcare_Title").isDisplayed();
		String title1= getObject("Radial_PatientEngagement_patientcenteredcare_Title").getText();
		System.out.println(title1);
		Assert.assertTrue(title1.contains("Patient Engagement/patient-centered care"));
		
		 Thread.sleep(50000L);
		Select mnt= new Select(driver.findElement(By.id("singleSelect")));
		mnt.selectByIndex(3);
		Thread.sleep(3000);
		mnt.selectByIndex(6);
		Thread.sleep(3000);
		mnt.deselectByVisibleText("Overall");
		
		Select mnt1= new Select(driver.findElement(By.id("singleSelect")));
		mnt.selectByIndex(2);
		Thread.sleep(3000);
		mnt.selectByIndex(6);
		Thread.sleep(3000);
		mnt.deselectByVisibleText("Staff worked together - MD");
		
	}


	}
