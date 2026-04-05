// hooks/world.ts
// ─────────────────────────────────────────────────────────────────────────────
// Custom World class: holds the Playwright browser, context and page so they
// are shared across all steps in a single scenario.
// ─────────────────────────────────────────────────────────────────────────────
import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium } from 'playwright';
import { LoginPage }            from '../pages/LoginPage';
import { AddEmployeePage }      from '../pages/AddEmployeePage';
import { PersonalDetailsPage }  from '../pages/PersonalDetailsPage';

export class CustomWorld extends World {
  // Playwright primitives
  browser!:  Browser;
  context!:  BrowserContext;
  page!:     Page;

  // Page Objects — instantiated after `page` is ready (see Before hook)
  loginPage!:           LoginPage;
  addEmployeePage!:     AddEmployeePage;
  personalDetailsPage!: PersonalDetailsPage;

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(CustomWorld);
