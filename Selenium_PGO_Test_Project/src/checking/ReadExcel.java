package checking;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;

import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.openqa.selenium.By;

import datatable.Xls_Reader;
import tests.testBase;

public class ReadExcel extends testBase{

	public static void main(String[] args) throws Exception {
		
	//	datatable = new Xls_Reader (System.getProperty("user.dir")+"//src//config//Suite1.xlsx");
		File src=new File(System.getProperty("user.dir")+"//src//config//Suite1.xlsx");
		FileInputStream fis= new FileInputStream(src);
		XSSFWorkbook wb = new XSSFWorkbook(fis);
		XSSFSheet sheet2= wb.getSheetAt(1);  //selecting 2nd sheet
		
		String username= sheet2.getRow(2).getCell(2).getStringCellValue();
		System.out.println(username);
		
		driver.findElement(By.xpath("")).sendKeys(username);
	}

}
 