const { expect } = require('@playwright/test');

class HomePage {
    constructor(page) {
        this.page = page;
        this.topFrame = null;
        this.contentsFrame = null;
        this.mainFrame = null;
        this.footerFrame = null;
    }

    async waitForFrames() {
        // Retry until both frames appear
        await this.page.waitForLoadState('domcontentloaded');
        this.topFrame = this.page.frame({ name: 'top' });
        this.contentsFrame = this.page.frame({ name: 'contents' });
        this.mainFrame = this.page.frame({ name: 'main' });
        this.footerFrame = this.page.frame({ name: 'Footer' });

        


    }

    async initilizedLocators()
    {
        this.dashboardId = this.contentsFrame.locator("#PCIMenut0");
        this.orgChartId = this.contentsFrame.locator("#PCIMenut1");
        this.taxSubmissionin= this.contentsFrame.locator("#PCIMenut2");
        this.employeeReferral = this.contentsFrame.locator("#PCIMenut3");
        this.projectMgmt = this.contentsFrame.locator("#PCIMenut4");
        this.timesheet = this.contentsFrame.locator("#PCIMenut9");
        this.humanResources = this.contentsFrame.locator("#PCIMenut13");
        this.libraryMgmt = this.contentsFrame.locator("PCIMenut18");
        this.leaveApplication = this.contentsFrame.locator("PCIMenut20");
        this.travel = this.contentsFrame.locator("#PCIMenut31");
        this.infoDesk = this.contentsFrame.locator("#PCIMenut34");
        this.venueBooking = this.contentsFrame.locator("#PCIMenut44");
        this.OrgCapabilities = this.contentsFrame.locator("#PCIMenut45")
        this.projecMgntTicket = this.contentsFrame.locator("#PCIMenut5");
        this.myTimeSheet = this.contentsFrame.locator("#PCIMenut10");
        this.rejectTimeSheet = this.contentsFrame.locator("#PCIMenut11");
        this.teamTimeSheet = this.contentsFrame.locator("#PCIMenut12");

        this.dashBordTeam = this.mainFrame.locator("label[for='rdTeam']");
        this.orgBChartLocateMe = this.mainFrame.locator("#ImgBtnWhereAmI");
        this.taxSubmissionHeader = this.mainFrame.locator("td[class='header']");
        this.referSaveBtn = this.mainFrame.locator("#btnSave");
        this.myTimeSheetSaveBtn = this.mainFrame.locator("#submit");
        this.labelRejectTimesheet = this.mainFrame.locator("label[for='rdMyRejectedTimesheet']");
        this.teamTimeSheetBtn = this.mainFrame.locator("#btnFindPending");

    }

    async clickDashBoard() {
        // Example: click a menu item inside the left frame
        console.log("Befor click DashBoard")
        await this.dashboardId.click();
        await expect(this.dashBordTeam).toHaveText("Team");
        console.log("After DashBoard Click");
        //await this.page.pause();
       

    }

    async clickOrgChat() {
        await this.orgChartId.click();
        await expect(this.orgBChartLocateMe).toHaveAttribute("name","ImgBtnWhereAmI");

    }

    async clickTaxSubmission()
    {
        await this.taxSubmissionin.click();
        await expect(this.taxSubmissionHeader).toHaveText("Investment Proof Submission ");
        console.log("Valdation for Tax Submission Is Done");

    }

    async clickRefer()
    {
        await this.employeeReferral.click();
        await expect(this.referSaveBtn).toHaveAttribute("value","Submit");
        console.log("Referal Btn Clicked Successfully");
    }

    async clickProjectMgnt()
    {
      await this.projectMgmt.click();
      await expect(this.projecMgntTicket).toHaveText("Tickets");
      console.log("Project Mgmt Clicked Successfully");
    }

    async clickMyTimeSheet()
    {
        await this.timesheet.click();
        await this.myTimeSheet.click();
        await expect(this.myTimeSheetSaveBtn).toHaveText("Submit");
        console.log("My Time Sheet has been clicked successfully");

    }

    async clickRejectTimeSheet()
    {
        await this.timesheet.click();
        await this.rejectTimeSheet.click();
        await expect(this.labelRejectTimesheet).toHaveText("Self");
        console.log("Successfully clicked Reject time sheet");

    }

    async clickTeamTimeSheet()
    {
        await this.timesheet.click();
        await this.teamTimeSheet.click();
        await expect(this.teamTimeSheetBtn).toHaveAttribute("value", "Show");
        console.log("Successfully Cliceked Team Time Sheet")

    }






    async getOpitonFromContextMenu() {
        const allElements = this.contentsFrame.locator("*[id*='PCIMenut']");
        const count = await allElements.count();
        let allVisible = "";
        let visibleCount = 0;
        for (let i = 0; i < count; i++) {
            if (await allElements.nth(i).isVisible()) {
                console.log(await allElements.nth(i).allTextContents())
                if ((await allElements.nth(i).allTextContents()).toString().length > 1) {
                    allVisible = allVisible + "," + await allElements.nth(i).allTextContents()
                    visibleCount++;

                }

            }
        }

        console.log('Visible menu items:', visibleCount);
        let actList = allVisible.trim().substring(1, allVisible.trim().length);
        console.log(allVisible.trim().substring(1, allVisible.trim().length))
        return allVisible.trim().substring(1, allVisible.trim().length)
    }


    async clickLeftPanelMenu(optionName)
    {
       const id = await this.getLocator(optionName)
       this.page.locator(id);
    }



    async verifyContentHeader(expectedHeader) {
        // Example: verify some header text inside the content frame
        const headerLocator = this.contentFrame.locator('h1');
        await expect(headerLocator).toHaveText(expectedHeader);
    }

    async getLocator(elementName) {
        switch (elementName.toLowerCase()) {
            case 'Dashboard':
                return "#PCIMenut0";

            case 'OrgChart':
                return "#PCIMenut1";

            case 'TaxSubmissionin':
                return "#PCIMenut2"

            case 'EmployeeReferral':
                return "#PCIMenut3";

            case 'ProjectMgmt':
                return "#PCIMenut4"

            case 'Timesheet':
                return "#PCIMenut9";

            case 'HumanResources':
                return "#PCIMenut13";

            case 'LibraryMgmt':
                return "#PCIMenut18";

            case 'LeaveApplication':
                return "#PCIMenut20";
            case 'Travel':
                return "#PCIMenut31";

            case 'InfoDesk':
                return "#PCIMenut34";

            case 'VenueBooking':
                return "#PCIMenut44"

            case 'OrgCapabilities':
                return "#PCIMenut45";

            default:
                throw new Error(`No Id found for element: ${elementName}`);
        }
    }

    async getTopMenuOptons() {
        let topOption = [];

        const visibleLinks = await this.topFrame.locator(".topicn", { visible: true });
        const countTop = await visibleLinks.count();
        console.log(countTop);
        for (let i = 0; i < countTop; i++) {
            let optionsOnTop = (await visibleLinks.nth(i).textContent()).trim()
            console.log(optionsOnTop);
            topOption.push(optionsOnTop);
        }

        console.log(topOption);

    }



}

module.exports = { HomePage };