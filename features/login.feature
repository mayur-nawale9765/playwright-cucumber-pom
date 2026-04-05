# features/login.feature
# ─────────────────────────────────────────────────────────────────────────────
# Feature : OrangeHRM Login
# Tests the login page with valid and invalid credentials
# ─────────────────────────────────────────────────────────────────────────────

@login
Feature: OrangeHRM Login

  Background:
    Given the user is on the OrangeHRM login page

  @smoke @valid-login
  Scenario: Successful login with valid credentials
    When the user enters username "Admin" and password "admin123"
    And the user clicks the Login button
    Then the Dashboard page should be displayed
    And the header should contain text "Dashboard"

  # @negative @invalid-login
  # Scenario Outline: Login fails with invalid credentials
  #   When the user enters username "<username>" and password "<password>"
  #   And the user clicks the Login button
  #   Then an error message "Invalid credentials" should be displayed

  #   Examples:
  #     | username    | password    |
  #     | wrongUser   | wrongPass   |
  #     | Admin       | wrongPass   |
  #     | wrongUser   | admin123    |
