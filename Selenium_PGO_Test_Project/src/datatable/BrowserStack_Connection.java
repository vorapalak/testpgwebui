package datatable;

import org.openqa.selenium.By;
import org.openqa.selenium.Platform;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.remote.DesiredCapabilities;
import org.openqa.selenium.remote.RemoteWebDriver;

import java.net.URL;

public class BrowserStack_Connection {

  public static final String USERNAME = "gracetolan1";
  public static final String AUTOMATE_KEY = "Cy5XzKx9s6JZz2jos8VD";
  public static final String URL = "http://hub.browserstack.com/wd/hub";

  public static void main(String[] args) throws Exception {

    DesiredCapabilities caps = new DesiredCapabilities();
    caps.setCapability("browserstack.user", "gracetolan1");
    caps.setCapability("browserstack.key", "Cy5XzKx9s6JZz2jos8VD");
    caps.setCapability("browser", "IE");
    caps.setCapability("browser_version", "7.0");
    caps.setCapability("os", "Windows");
    caps.setCapability("os_version", "XP");
    caps.setCapability("browserstack.debug", "true");


    WebDriver driver = new RemoteWebDriver(new URL(URL), caps);
//    driver.get("http://www.google.com");
    driver.get("http://pe-ir-web1d/#/login");
    WebElement element = driver.findElement(By.name("q"));

    element.sendKeys("BrowserStack");
    element.submit();

    System.out.println(driver.getTitle());
    driver.quit();

  }
}