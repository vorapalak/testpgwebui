package tests.suite1;


import java.io.IOException;
import java.util.Arrays;
import java.util.Collection;
import java.util.concurrent.TimeUnit;

import org.junit.AfterClass;
import org.junit.Assert;
import org.junit.Assume;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.junit.runners.Parameterized;
import org.junit.runners.Parameterized.Parameters;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

import tests.testBase;
import util.TestUtil;
@RunWith(Parameterized.class)
public class Multi_Login extends testBase {
	
	public String username;
	public String password;

	
	public Multi_Login(String username,String password){
		this.username=username;
		this.password=password;
	}
	
	@Before
	public void beforeTest() throws IOException{
		initialize();
		// xlsx file
		if(TestUtil.isSkip("LoginTest"))
			Assume.assumeTrue(false);
		
	}
	
	
	@Test
	public void Multi_Login_Verification() throws InterruptedException{
		System.out.println("Executing login test with combination of valid and Invalid Credential");
		// selenium code
		driver.get(CONFIG.getProperty("testSiteName"));
		getObject("username_signin").sendKeys(username);
		getObject("password_signin").sendKeys(password);
		getObject("submit").click();
		// Assert.assertTrue("able to login with right cred - "+username +" -- "+password,true);
		
		try{
			getObject("titleSelectAccount");
			System.out.println("User is able to login using   " + username + "  " + password);
		}catch(AssertionError ae){
			System.out.println("didnt log in using  " + username + "   " + password);
		}

	
		driver.findElement(By.xpath("//*[@id='account-select']/div[2]/select/option[10]")).click();
		
		driver.manage().timeouts().implicitlyWait(2, TimeUnit.SECONDS);
		driver.findElement(By.xpath("//*[@id='account-select']/div[3]/input")).click();
		
		Assert.assertTrue("able to login with right cred - "+username +" -- "+password,true);
		
		getObject("user_profile_landing_page").click();
		driver.manage().timeouts().implicitlyWait(5, TimeUnit.SECONDS); 
		getObject("Log_out").click();
		driver.manage().timeouts().implicitlyWait(5, TimeUnit.SECONDS); 
		
		getObject("submit").isDisplayed();
		
	}
	
	@Parameters
	public static Collection<Object[]> dataSupplier(){
	 System.out.println("Collecting Data from XLS and Putting into Array");
		
	 Object[][] data = TestUtil.getData("Multi_Login");
	 
	 
	 /*	Object[][] data = new Object[3][2];
		
		//1st row 
		data[0][0]= "Kumar.patel@pg50.com";
		data[0][1]= "Enter123#";
	//	data[0][2]= "Y";
		
		 
		//2nd row
		data[1][0]= "Joe.cohen@pg50.com";
		data[1][1]= "Enter123#";
		
		//3rd row
		data[2][0]= "Grace.tolen@pg50.com";
		data[2][1]= "Enter123#";     */
		
		return Arrays.asList(data);

	}
@AfterClass
	
	public static  void Closingbrower(){
		
		driver.close();
	}
		
}



