Feature: Login to Orange HRM

    Scenario: Navigate to landing page
        Given I am launching the browser
        When I enter url as "https://opensource-demo.orangehrmlive.com/"
        And I enter username field as "Admin" 
        And I enter password field ad "admin123" 
        And I click on login button 
        Then I should see landing page