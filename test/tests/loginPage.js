describe('ApproveHub App Test', () => {
    
    it('should verify the app launch and UI elements', async () => {
        const mainScreen = await $('//android.widget.FrameLayout[@resource-id="android:id/content"]/android.widget.FrameLayout/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup/android.view.ViewGroup[2]');
        await mainScreen.waitForDisplayed({ timeout: 10000 });

        expect(await mainScreen.isDisplayed()).toBe(true);
        console.log("Main Screen is displayed");

        const logo = await $('//android.widget.LinearLayout[@resource-id="com.piersoft.approvehub:id/action_bar_root"]');
        await logo.waitForDisplayed({ timeout: 5000 });

        expect(await logo.isDisplayed()).toBe(true);
        console.log("ApproveHub Logo is displayed");
    });

    it('should enter phone number and click Sign In', async () => {
        const phoneNumberField = await $('//android.widget.EditText[@text="Enter phone number"]');
        await phoneNumberField.waitForDisplayed({ timeout: 5000 });
        await phoneNumberField.setValue('7569147913');
        console.log("Phone number entered");

        const signInButton = await $('//android.widget.TextView[@text="Sign In"]');
        await signInButton.waitForDisplayed({ timeout: 5000 });
        await signInButton.click();
        console.log("Sign In button clicked");
    });

    it('should enter authentication code manually and confirm', async () => {
        const authField = await $('//android.widget.EditText[@text="Authentication code"]');
        await authField.waitForDisplayed({ timeout: 15000 });

        await driver.pause(15000); // Allow manual entry
        const confirmBtn = await $('//android.view.ViewGroup[@content-desc="Confirm"]');
        await confirmBtn.waitForDisplayed({ timeout: 10000 });
        await confirmBtn.click();
        console.log("Confirm button clicked");
    });

    it('should perform PR approval flow', async () => {
        const prText = "PR7000002558";  // The PR record to search for
        let prElement;
        let isPRFound = false;

        for (let i = 0; i < 5; i++) {  // Scroll max 5 times
            try {
                prElement = await $(`//android.widget.TextView[@text="${prText}"]`);
                if (await prElement.isDisplayed()) {
                    isPRFound = true;
                    break;
                }
            } catch (error) {
                console.log(`Scrolling to find PR record: ${prText} (Attempt ${i + 1})`);
                await driver.execute('mobile: scroll', { direction: 'down' });
            }
        }

        if (!isPRFound) {
            throw new Error(`PR record ${prText} not found after scrolling.`);
        }

        await prElement.waitForDisplayed({ timeout: 5000 });
        await prElement.click();
        console.log(`Clicked on PR: ${prText}`);

        // Click on "Approve All" button
        const approveAllButton = await $('//android.widget.TextView[@text="Approve All"]');
        await approveAllButton.waitForDisplayed({ timeout: 10000 });
        await approveAllButton.click();
        console.log("Clicked on Approve All button");

        // Confirm approval action
        const approvalConfirmation = await $('//android.widget.Button[@resource-id="android:id/button1" and @text="YES"]');
        await approvalConfirmation.waitForDisplayed({ timeout: 5000 });
        await approvalConfirmation.click();
        console.log("Approval process completed successfully");
    });
});
