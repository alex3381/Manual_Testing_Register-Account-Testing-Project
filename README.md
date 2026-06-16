
**TutorialsNinja Register Account Manual Testing Project**

  **Project Overview**

This repository contains a manual software testing project for the **Register Account** module of the TutorialsNinja demo eCommerce web application.

The project demonstrates the end-to-end manual testing process for a registration feature, including test planning, scenario design, test case preparation, test data creation, test execution, evidence capture, defect tracking, traceability, and reporting.

The work is structured to reflect a practical QA workflow that can be reviewed by hiring managers, recruiters, and QA teams.


## Application Under Test

| Item                  | Details                                                   |
| --------------------- | --------------------------------------------------------- |
| Application           | TutorialsNinja Demo Web Application                       |
| Module Tested         | Register Account                                          |
| Application Type      | eCommerce Web Application                                 |
| Test Type             | Manual Functional Testing                                 |
| Testing Approach      | Black-box testing                                         |
| Main Test Environment | Windows 11 / Microsoft Edge                               |
| Project Focus         | Account registration validation and user-facing behaviour |

Application URL:

*https://tutorialsninja.com/demo/index.php?route=account/register*

  **Project Objective**

The objective of this project is to test the Register Account functionality from a customer/user perspective and verify that the registration process behaves correctly under valid and invalid input conditions.

**The project focuses on:**

   * successful account registration;
   * mandatory field validation;
   * email address validation;
   * password and confirm password validation;
   * privacy policy agreement validation;
   * duplicate email handling;
   * registration evidence capture;
   * test execution reporting.


  **Scope of Testing**

  **In Scope**

The following Register Account behaviours were covered:

| Area                     | Coverage                                                             |
| ------------------------ | -------------------------------------------------------------------- |
| Register page access     | Confirming that the Register Account page loads correctly            |
| Mandatory fields         | First Name, Last Name, E-Mail, Telephone, Password, Confirm Password |
| Successful registration  | Valid registration using required fields                             |
| Blank form validation    | Validation when required fields are left blank                       |
| Invalid email validation | Browser and application validation for incorrect email format        |
| Password mismatch        | Validation when Password and Confirm Password do not match           |
| Password length          | Validation when password does not meet minimum length requirement    |
| Privacy Policy           | Validation when the Privacy Policy checkbox is not selected          |
| Duplicate email          | Warning when an already registered email address is used             |
| Evidence capture         | Screenshots recorded for key test outcomes                           |

  **Out of Scope**

The following areas were not tested in this Register module cycle:

  * Login module;
  * forgot password module;
  * checkout flow;
  * payment processing;
  * admin/backend functionality;
  * database validation;
  * automation testing;
  * performance testing;
  * security penetration testing.

These areas may be covered in later testing cycles.


**Test Artefacts Included**

  This repository includes the following QA artefacts:

| Artefact              | Description                                                                       |
| --------------------- | --------------------------------------------------------------------------------- |
| Test Plan             | Defines the testing scope, approach, environment, risks, and deliverables         |
| Test Scenarios        | High-level Register Account scenarios                                             |
| Test Cases            | Detailed manual test cases with steps, data, expected results, and actual results |
| Test Data             | Valid and invalid data used during registration testing                           |
| Execution Summary     | Summary of Register test execution results                                        |
| Evidence Index        | Mapping between test cases and screenshot evidence                                |
| Traceability Matrix   | Links test scenarios to test cases and evidence                                   |
| Defect Log            | Defect tracking structure for failed tests or observed issues                     |
| Test Execution Report | Register cycle execution report                                                   |
| Test Summary Report   | Final summary of testing activities and outcomes                                  |
| Screenshot Evidence   | Evidence captured during test execution                                           |


**Folder Structure**

```text
tutorialsninja-register-account-testing-project/
│
├── 00-project-overview/
│   ├── project-overview.pdf
│   ├── project-process-log.pdf
│   ├── project-tree.pdf
│   └── project-tree.txt
│
├── 01-test-plan/
│   ├── tutorials-ninja-test-plan.docx
│   └── tutorials-ninja-test-plan.pdf
│
├── 02-test-scenarios/
│   └── register-test-scenarios.xlsx
│
├── 03-test-cases/
│   ├── register-test-cases-designed.xlsx
│   └── register-test-cases-executed.xlsx
│
├── 04-test-data/
│   └── register-test-data.xlsx
│
├── 05-test-execution/
│   └── register-cycle-01/
│       ├── executed-test-cases/
│       ├── execution-summary/
│       └── test-execution-report/
│
├── 06-traceability-matrix/
│   └── register-traceability-matrix.xlsx
│
├── 07-evidence/
│   ├── evidence-index.xlsx
│   └── screenshots/
│       └── register/
│
├── 08-defect-management/
│   ├── defect-log.xlsx
│   └── defect-reports/
│
├── 09-reports/
│   ├── register-test-summary-report.docx
│   └── register-test-summary-report.pdf
│
├── 10-github-assets/
│   └── images/
│
└── 11-next-modules-backlog/
    └── next-modules-backlog.md
```





**Test Design Techniques Used**

  The following black-box test design techniques were applied:

| Technique                | How It Was Used                                                                      |
| ------------------------ | ------------------------------------------------------------------------------------ |
| Equivalence Partitioning | Used to group valid and invalid registration input data                              |
| Boundary Value Analysis  | Used for password length validation                                                  |
| Negative Testing         | Used for blank fields, invalid email, duplicate email, and privacy policy validation |
| Error Guessing           | Used to identify likely user input mistakes                                          |
| Use Case Testing         | Used to test the normal registration flow from a user perspective                    |



**Register Test Coverage Summary**

| Test Case ID | Test Area                                           | Status   |
| ------------ | --------------------------------------------------- | -------- |
| TC_REG_001   | Successful registration with valid mandatory fields | Executed |
| TC_REG_002   | Registration with all fields                        | Designed |
| TC_REG_003   | Blank mandatory fields validation                   | Executed |
| TC_REG_004   | Password mismatch validation                        | Executed |
| TC_REG_005   | Privacy Policy validation                           | Executed |
| TC_REG_006   | Password minimum length validation                  | Executed |
| TC_REG_007   | Duplicate email validation                          | Executed |
| TC_REG_008   | Newsletter option behaviour                         | Designed |
| TC_REG_009   | Invalid email validation                            | Executed |



**Evidence Captured**

Screenshots were captured for key registration outcomes, including:

* successful account creation;
* blank mandatory field validation;
* password mismatch warning;
* privacy policy warning;
* password minimum length warning;
* duplicate email warning;
* invalid email browser validation.

The screenshot evidence is stored in:


07-evidence/screenshots/register/

The evidence is mapped to test cases in:

07-evidence/evidence-index.xlsx


**Execution Summary**

The Register Account module was executed as **Cycle 01**.

| Area                   | Summary                   |
| ---------------------- | ------------------------- |
| Module Tested          | Register Account          |
| Cycle                  | Register Cycle 01         |
| Test Type              | Manual Functional Testing |
| Evidence Captured      | Yes                       |
| Execution Recorded     | Yes                       |
| Traceability Completed | Yes                       |
| Defect Log Prepared    | Yes                       |

Detailed execution results are available in:


05-test-execution/register-cycle-01/


**Defect Management**

A defect log has been included to record any failed tests or observed issues during execution.

**The defect management structure includes:**

* defect ID;
* module/feature;
* defect title;
* steps to reproduce;
* expected result;
* actual result;
* severity;
* priority;
* evidence reference;
* defect status.

Defect files are stored in:


08-defect-management/




**Reports**

The project includes reporting documents to summarise the Register Account testing activity.

Reports include:

* test execution report;
* test summary report;
* coverage summary;
* evidence index;
* traceability matrix.

These reports are intended to show how the test work was planned, executed, evidenced, and concluded.



**Skills Demonstrated**

This project demonstrates practical manual QA skills, including:

* understanding application functionality;
* preparing test scenarios;
* writing structured test cases;
* preparing positive and negative test data;
* executing manual test cases;
* recording actual results;
* capturing screenshot evidence;
* identifying validation behaviour;
* maintaining traceability between scenarios, test cases, and evidence;
* preparing test execution and summary reports;
* organising QA artefacts for portfolio presentation.


**Tools Used**

| Tool            | Purpose                                                                       |
| --------------- | ----------------------------------------------------------------------------- |
| Microsoft Excel | Test cases, test data, execution summary, traceability matrix, evidence index |
| Microsoft Word  | Test plan and reports                                                         |
| PDF             | Final report and documentation format                                         |
| Microsoft Edge  | Test execution browser                                                        |
| Screenshot Tool | Evidence capture                                                              |
| GitHub          | Portfolio repository and project presentation                                 |



**Project Status**

| Area                    | Status    |
| ----------------------- | --------- |
| Test Plan               | Completed |
| Register Test Scenarios | Completed |
| Register Test Cases     | Completed |
| Register Test Data      | Completed |
| Register Test Execution | Completed |
| Evidence Capture        | Completed |
| Traceability Matrix     | Completed |
| Defect Log              | Completed |
| Test Execution Report   | Completed |
| Test Summary Report     | Completed |
| Next Module Backlog     | Prepared  |



 **Next Testing Modules**

The next planned modules for future testing are:

1. Login
2. Logout
3. Forgotten Password
4. Search
5. Product Display Page
6. Add to Cart
7. Shopping Cart
8. Checkout
9. Contact Us
10. Footer and Menu Navigation

These modules are listed in the next-module backlog folder.



**Notes**

This is an independent manual testing portfolio project based on the publicly available TutorialsNinja demo web application. The project focuses on user-visible behaviour and does not include backend, database, payment gateway, automation, or production-level testing.

