# features/createEmployee.feature
# ─────────────────────────────────────────────────────────────────────────────
# Feature : Create Employee via PIM
# Scenario: Data-driven using Scenario Outline + Examples table
#           (maps 1-to-1 with your orangehrm.xlsx test data)
# ─────────────────────────────────────────────────────────────────────────────

@pim @create-employee
Feature: Create Employee in PIM Module

  Background:
    Given the user is on the OrangeHRM login page
    When the user enters username "Admin" and password "admin123"
    And the user clicks the Login button
    Then the Dashboard page should be displayed

  @smoke
  Scenario: Verify user can create an employee successfully
    Given the user navigates to the PIM module
    When the user clicks the Add Employee button
    And the user enters first name "Rohit" and last name "Sharma"
    And the user clicks the Save button
    Then the Personal Details page should be displayed
    When the user selects gender "Male"
    And the user selects marital status "Married"
    And the user saves the Personal Details
    Then a success message "Successfully Updated" should be displayed

  # ── Data-Driven: one scenario execution per row in the Examples table ────────
  @data-driven @regression
  Scenario Outline: Create multiple employees with different personal details
    Given the user navigates to the PIM module
    When the user clicks the Add Employee button
    And the user enters first name "<firstName>" and last name "<lastName>"
    And the user clicks the Save button
    Then the Personal Details page should be displayed
    When the user selects gender "<gender>"
    And the user selects marital status "<maritalStatus>"
    And the user saves the Personal Details
    Then a success message "Successfully Updated" should be displayed

    # ── Test Data (from orangehrm.xlsx) ───────────────────────────────────────
    Examples:
      | firstName  | lastName  | gender | maritalStatus |
      | Virat      | Kohli     | Male   | Married       |
      | Shubhman   | Gill      | Male   | Single        |
      | Smruti     | Mandhana  | Female | Single        |
      | Abhishek   | Sharma    | Male   | Single        |
