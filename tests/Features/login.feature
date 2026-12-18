@login @E2E
Feature: To validate the login functionallity of the facebook application

Background:
   Given The user should be in facebook page

@smoke @regression
Scenario: Login Invalid-To validate the login functionallity with Invalid Credentails

When The user has to fill the username "ramesh@gmail.com" and password "123456789"
And The user has to click the login button
Then The user should be navigate to Invalid page

@sanity @regression
Scenario: Login Valid-To validate the login functionallity with valid Credentails

When The user has to fill the username "kumar@gmail.com" and password "643156262"
And The user has to click the login button
Then The user should be navigate to Invalid page
