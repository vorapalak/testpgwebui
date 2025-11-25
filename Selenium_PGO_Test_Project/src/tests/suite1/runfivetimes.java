package tests.suite1;

import java.io.IOException;
import java.util.Arrays;
import java.util.List;
import java.util.concurrent.TimeUnit;

import org.junit.Assert;
import org.junit.Assume;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.junit.runners.Parameterized;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.firefox.FirefoxDriver;
import org.openqa.selenium.support.ui.Select;

import tests.testBase;
import util.TestUtil;

@RunWith(Parameterized.class)
public class runfivetimes extends testBase {
    @Parameterized.Parameters
    public static List<Object[]> data() {
        return Arrays.asList(new Object[5][0]);
    }


    @Test public void runfivetimes() throws InterruptedException, IOException{
    	 Thread.sleep(2000L);
    	
    	
    	 WebDriver driver = new FirefoxDriver();
    	 driver.navigate().to("http://pe-ir-web1q/#/login");
    	 
	   System.out.println("Executing login test");
	    driver.findElement(By.id("emailInput")).clear();
	    driver.findElement(By.id("emailInput")).sendKeys("Pramod.venkataswamy@pg50.com");
	    driver.findElement(By.id("passwordInput")).clear();
	    driver.findElement(By.id("passwordInput")).sendKeys("Enter123#");  
	    driver.findElement(By.xpath("//input[@value='Login']")).click();
	    new Select(driver.findElement(By.xpath("//form[@id='account-select']/div[2]/select"))).selectByVisibleText("Central General 1 (50001)");
	    driver.findElement(By.cssSelector("input.btn.btn-primary")).click();
	    driver.findElement(By.cssSelector("li.sub-nav-container > a")).click();
	    driver.findElement(By.xpath("//div[@id='side-nav']/ul/li[2]/ul/li[5]/a/span")).click();	    
	    driver.findElement(By.xpath("//a[@id='dropdownMenu1']/i")).click();
	    driver.findElement(By.linkText("Edit Widget")).click();
	    driver.findElement(By.xpath("//div[@id='screen-name']/div[3]/div/div/div/div/div[2]/button[2]")).click();
	    driver.findElement(By.xpath("//div[@id='screen-survey-item']/div[2]/div/div/div/div/div[2]/button[2]")).click();
	    driver.findElement(By.xpath("//div[@id='screen-date']/div[2]/div/div/div/div/div[2]/button[2]")).click();
	    driver.findElement(By.xpath("//div[@id='screen-metrics']/div[2]/div/div/div/div/div[2]/button[2]")).click();
	  }
}
