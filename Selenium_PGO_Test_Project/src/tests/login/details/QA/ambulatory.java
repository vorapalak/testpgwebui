package tests.login.details.QA;




	import java.util.regex.Pattern;
	import java.util.concurrent.TimeUnit;
	import org.junit.*;
	import static org.junit.Assert.*;
	import static org.hamcrest.CoreMatchers.*;
	import org.openqa.selenium.*;
	import org.openqa.selenium.firefox.FirefoxDriver;
	import org.openqa.selenium.support.ui.Select;

	public class ambulatory {
	  private WebDriver driver;
	  private String baseUrl;
	  private boolean acceptNextAlert = true;
	  private StringBuffer verificationErrors = new StringBuffer();

	  @Before
	  public void setUp() throws Exception {
	    driver = new FirefoxDriver();
	    baseUrl = "http://pe-ir-web1q/";
	    driver.manage().timeouts().implicitlyWait(30, TimeUnit.SECONDS);
	  }

	  @Test
	  public void testAmbulatory() throws Exception {
	    driver.get(baseUrl + "/#/login");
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
	    new Select(driver.findElement(By.xpath("//div[@id='screen-name']/div[2]/div[2]/div/select"))).selectByVisibleText("Emergency Department");
	    driver.findElement(By.xpath("//div[@id='screen-name']/div[3]/div/div/div/div/div[2]/button[2]")).click();
//	    driver.findElement(By.xpath("//input[@type='checkbox']")).click();
	    driver.findElement(By.xpath("//div[@id='screen-survey-item']/div[2]/div/div/div/div/div[2]/button[2]")).click();
	    driver.findElement(By.xpath("//div[@id='screen-date']/div[2]/div/div/div/div/div[2]/button[2]")).click();
	    driver.findElement(By.xpath("//div[@id='screen-date']/div[2]/div/div/div/div/div[2]/button[2]")).click();
	    driver.findElement(By.xpath("//div[@id='screen-metrics']/div[2]/div/div/div/div/div[2]/button[2]")).click();
	    driver.findElement(By.xpath("//div[@id='wizard-breakout-comparison']/div/div[2]/div/div/div/div/div[2]/button[2]")).click();
	  }

	  @After
	  public void tearDown() throws Exception {
	    driver.quit();
	    String verificationErrorString = verificationErrors.toString();
	    if (!"".equals(verificationErrorString)) {
	      fail(verificationErrorString);
	    }
	  }

	  private boolean isElementPresent(By by) {
	    try {
	      driver.findElement(by);
	      return true;
	    } catch (NoSuchElementException e) {
	      return false;
	    }
	  }

	  private boolean isAlertPresent() {
	    try {
	      driver.switchTo().alert();
	      return true;
	    } catch (NoAlertPresentException e) {
	      return false;
	    }
	  }

	  private String closeAlertAndGetItsText() {
	    try {
	      Alert alert = driver.switchTo().alert();
	      String alertText = alert.getText();
	      if (acceptNextAlert) {
	        alert.accept();
	      } else {
	        alert.dismiss();
	      }
	      return alertText;
	    } finally {
	      acceptNextAlert = true;
	    }
	  }
	}


