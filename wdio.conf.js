exports.config = {
    runner: 'local',
    specs: ['./test/tests/**/*.js'], // Path to your test files
    maxInstances: 1,
    capabilities: [{
        platformName: 'Android',
        'appium:platformVersion': '12',
        'appium:deviceName': 'appmain',
        'appium:app': 'C:\\Users\\nagadurga.k\\Downloads\\ApproveHub-UAT_REL-V1.0.0.apk',
        'appium:automationName': 'UiAutomator2',
        // 'autoGrantPermissions': true
    }],
    logLevel: 'info',
    services: ['appium'],
    appium: {
        command: 'appium',
        args: {
            port: 4723
        }
    },
    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        timeout: 60000
    }
};
