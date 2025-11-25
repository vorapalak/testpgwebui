package tests.suite1;

import org.junit.runner.RunWith;
import org.junit.runners.Suite;
import org.junit.runners.Suite.SuiteClasses;


@RunWith(Suite.class)
@SuiteClasses({
Create_Delete_widget_ScorecardTileWidget.class,
LoginTest.class,
LoginSelectAccountPageTest.class,
Create_Delete_Dashboard_Survey_item_comparison.class,
LandingPageProperties.class,
editWidget.class,
Landingpage_Switchingaccount.class,
Patient_Satis_Validation.class,
Nurse_Satis_Validation.class,
NX_DontDisplay_with_IneligibleAccount.class,
PX_DontDisplay_with_IneligibleAccount.class,
NSCI_DontDisplay_with_IneligibleAccount.class,
NSCI_Satis_Validation.class,
Logout_functionality.class,
})
public class FirstSuiteRunner {

}