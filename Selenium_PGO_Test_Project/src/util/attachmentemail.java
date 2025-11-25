package util;


import java.io.IOException;
import java.util.Date;
import java.util.Properties;
 
import javax.mail.Authenticator;
import javax.mail.Message;
import javax.mail.MessagingException;
import javax.mail.Multipart;
import javax.mail.PasswordAuthentication;
import javax.mail.Session;
import javax.mail.Transport;
import javax.mail.internet.AddressException;
import javax.mail.internet.InternetAddress;
import javax.mail.internet.MimeBodyPart;
import javax.mail.internet.MimeMessage;
import javax.mail.internet.MimeMultipart;
 
public class attachmentemail {
 
    public static void sendEmailWithAttachments(String host, String port,
            final String userName, final String password, String toAddress,
            String subject, String message, String[] attachFiles)
            throws AddressException, MessagingException {
        // sets SMTP server properties
        Properties properties = new Properties();
        properties.put("mail.smtp.host", host);
        properties.put("mail.smtp.port", port);
        properties.put("mail.smtp.auth", "true");
        properties.put("mail.smtp.starttls.enable", "true");
        properties.put("mail.user", userName);
        properties.put("mail.password", password);
 
        // creates a new session with an authenticator
        Authenticator auth = new Authenticator() {
            public PasswordAuthentication getPasswordAuthentication() {
                return new PasswordAuthentication(userName, password);
            }
        };
        Session session = Session.getInstance(properties, auth);
 
        // creates a new e-mail message
        Message msg = new MimeMessage(session);
 
        msg.setFrom(new InternetAddress(userName));
        InternetAddress[] toAddresses = { new InternetAddress(toAddress) };
        msg.setRecipients(Message.RecipientType.TO, toAddresses);
        msg.setSubject(subject);
        msg.setSentDate(new Date());
 
        // creates message part
        MimeBodyPart messageBodyPart = new MimeBodyPart();
        messageBodyPart.setContent(message, "text/html");
 
        // creates multi-part
        Multipart multipart = new MimeMultipart();
        multipart.addBodyPart(messageBodyPart);
 
        // adds attachments
        if (attachFiles != null && attachFiles.length > 0) {
            for (String filePath : attachFiles) {
                MimeBodyPart attachPart = new MimeBodyPart();
 
                try {
                    attachPart.attachFile(filePath);
                } catch (IOException ex) {
                    ex.printStackTrace();
                }
 
                multipart.addBodyPart(attachPart);
            }
        }
 
        // sets the multi-part as e-mail's content
        msg.setContent(multipart);
 
        // sends the e-mail
        Transport.send(msg);
 
    }
 
    /**
     * Test sending e-mail with attachments
     */
    public static void main(String[] args) {
        // SMTP info
        String host = "smtp.gmail.com";
        String port = "587";
        String mailFrom = "jigarpatel773@gmail.com";
        String password = "gyanjyot";
 
        // message info
        String mailTo = "kaivalya.patel@pressganey.com";
        String subject = "New email with attachments";
        String message = "I have some attachments for you.";
 
        // attachments
        String[] attachFiles = new String[7];
        attachFiles[0] = "C:\\Report_PressGaney\\index.html";
        attachFiles[1] = "C:\\Report_PressGaney\\allclasses-frame.html";
        attachFiles[2] = "C:\\Report_PressGaney\\all-tests.html";
        
        attachFiles[3] = "C:\\Report_PressGaney\\alltests-errors.html";
        attachFiles[4] = "C:\\Report_PressGaney\\alltests-fails.html";
        attachFiles[5] = "C:\\Report_PressGaney\\alltests-skipped.html";
        attachFiles[6] = "C:\\Report_PressGaney\\overview-frame.html";
        
//        attachFiles[15] = "C:\\Report_PressGaney\\TESTS-TestSuites.xml";
//        attachFiles[14] = "C:\\Report_PressGaney\\TEST-tests.suite1.FirstSuiteRunner.xml";
 //       attachFiles[16] = "C:\\Report_PressGaney\\stylesheet.css";
        
   /*    attachFiles[7] = "C:\\Report_PressGaney\\tests\\suite1\\0_FirstSuiteRunner.html";
        attachFiles[8] = "C:\\Report_PressGaney\\tests\\suite1\\0_FirstSuiteRunner-err.html";
        attachFiles[9] = "C:\\Report_PressGaney\\tests\\suite1\\0_FirstSuiteRunner-out.html";
        attachFiles[10] = "C:\\Report_PressGaney\\tests\\suite1\\0_FirstSuiteRunner-skipped.html";
        
        attachFiles[11] = "C:\\Report_PressGaney\\tests\\suite1\\c.html";
        attachFiles[12] = "C:\\Report_PressGaney\\tests\\suite1\\package-frame.html";
        attachFiles[13] = "C:\\Report_PressGaney\\tests\\suite1\\package-summary.html";    */
        
        try {
            sendEmailWithAttachments(host, port, mailFrom, password, mailTo,
                subject, message, attachFiles);
            System.out.println("Email sent.");
        } catch (Exception ex) {
            System.out.println("Could not send email.");
            ex.printStackTrace();
        }
    }
}
