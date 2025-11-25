package checking;

import datatable.Xls_Reader;

public class Test1 {

	public static void main(String[] args) {
		
		String testCases= "PostAddTest";
		Xls_Reader  datatable = new Xls_Reader (System.getProperty("user.dir")+"//src//config//Suite1.xlsx");
         System.out.println(datatable.getRowCount("Tests"));
	     System.out.println(datatable.getCellData("Tests", "TCID", 2));
	
 for(int rowNum=2; rowNum<=datatable.getRowCount("Tests"); rowNum++){
	 if(testCases.equals((datatable.getCellData("Tests", "TCID", rowNum)))){
		if(datatable.getCellData("Tests", "Runmode", rowNum).equals("Y"))
			  System.out.println("run the test");
		else
			System.out.println("skip the tests");
	 }
 }
	}

}
