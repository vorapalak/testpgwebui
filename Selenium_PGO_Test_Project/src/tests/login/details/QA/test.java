package tests.login.details.QA;

import java.util.regex.Pattern;
import java.util.concurrent.TimeUnit;
import org.junit.*;
import static org.junit.Assert.*;
import static org.hamcrest.CoreMatchers.*;
import org.openqa.selenium.*;
import org.openqa.selenium.firefox.FirefoxDriver;
import org.openqa.selenium.support.ui.Select;

public class test {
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
  public void test() throws Exception {
    driver.get("http://pe-ir-web1q/");
    driver.findElement(By.id("emailInput")).clear();
    driver.findElement(By.id("emailInput")).sendKeys("Pramod.venkataswamy@pg50.com");
    driver.findElement(By.id("passwordInput")).clear();
    driver.findElement(By.id("passwordInput")).sendKeys("Enter123#");
    driver.findElement(By.xpath("//input[@value='Login']")).click();
    new Select(driver.findElement(By.xpath("//form[@id='account-select']/div[2]/select"))).selectByVisibleText("Medical Practice Demo Group (50009)");
    driver.findElement(By.cssSelector("input.btn.btn-primary")).click();
    Thread.sleep(5000L);
    driver.findElement(By.cssSelector("a.ng-binding")).click();
    new Select(driver.findElement(By.xpath("//form[@id='account-select']/div[2]/select"))).selectByVisibleText("Central General 2 (50002)");
    driver.findElement(By.cssSelector("input.btn.btn-primary")).click();
    driver.findElement(By.cssSelector("div.row")).click();
    driver.findElement(By.cssSelector("a.ng-binding")).click();
    driver.findElement(By.cssSelector("button.btn.btn-primary")).click();
    driver.findElement(By.xpath("//div[@id='navbar']/ul/li[2]/a/i[2]")).click();
    driver.findElement(By.linkText("Log out")).click();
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
