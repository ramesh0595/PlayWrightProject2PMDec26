const reporter=require("cucumber-html-reporter")

const options={
    theme:"bootstrap",
    jsonFile:'reports/cucumber_report.json',
    output:'reports/custom_report.html',
    reportSuiteAsScenarios:true,
    launchReport:true,
    metadata:{
        "Tester Name":"Ramesh",
        "Environment":"QA",
        "Browser":"Chrome",
        "OS":"Windows 11",
        "Excuted":"Local"
    }
}

reporter.generate(options)