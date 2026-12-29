import XCTest

/// Walks through the app the way a user does and keeps a screenshot of every screen.
@MainActor
final class CariqUITests: XCTestCase {
    private var app: XCUIApplication!

    override func setUp() async throws {
        continueAfterFailure = false
        app = XCUIApplication()
        app.launchArguments = ["-inMemoryStore"]
        app.launch()
    }

    private func shot(_ name: String) {
        // Give photos a moment to decode; the pictures are the point of the screenshot.
        Thread.sleep(forTimeInterval: 1)
        let attachment = XCTAttachment(screenshot: app.screenshot())
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
    }

    private func tab(_ name: String) { app.tabBars.buttons[name].tap() }

    func testDailyRewardPaysOnce() {
        let claim = app.buttons["claimDailyReward"]
        XCTAssertTrue(claim.waitForExistence(timeout: 20))
        XCTAssertTrue(app.descendants(matching: .any)["0 Credits"].exists)
        claim.tap()
        XCTAssertTrue(app.staticTexts["Abgeholt"].waitForExistence(timeout: 5))
        XCTAssertFalse(claim.exists)
        XCTAssertTrue(app.descendants(matching: .any)["50 Credits"].exists)
    }

    func testRoundRewardsAndGarage() {
        XCTAssertTrue(app.buttons["continueLearning"].waitForExistence(timeout: 20))
        shot("01-home")
        app.swipeUp()
        shot("02-home-middle")
        app.swipeUp()
        shot("03-home-bottom")
        app.swipeDown()
        app.swipeDown()

        app.buttons["continueLearning"].tap()
        XCTAssertTrue(app.buttons["option-right"].waitForExistence(timeout: 5))
        shot("04-question")
        for i in 0..<8 {
            let wrong = i == 1
            let button = wrong ? app.buttons["option-wrong"].firstMatch : app.buttons["option-right"]
            XCTAssertTrue(button.waitForExistence(timeout: 5))
            button.tap()
            XCTAssertTrue(app.buttons["next"].waitForExistence(timeout: 5))
            if i == 0 { shot("05-right") }
            if wrong { shot("06-wrong") }
            app.buttons["next"].tap()
        }
        XCTAssertTrue(app.staticTexts["7 von 8 richtig"].waitForExistence(timeout: 5))
        shot("07-summary")
        app.buttons["finishRound"].tap()
        XCTAssertTrue(app.buttons["continueLearning"].waitForExistence(timeout: 5))
        shot("08-home-after-round")

        // A brand round repeats its cars, so something unlocks and shows up in the garage.
        tab("Lernen")
        app.descendants(matching: .any)["brand-mazda"].firstMatch.scrollIntoView(in: app)
        app.descendants(matching: .any)["brand-mazda"].firstMatch.tap()
        app.buttons["Mazda üben"].tap()
        for _ in 0..<8 {
            XCTAssertTrue(app.buttons["option-right"].waitForExistence(timeout: 5))
            app.buttons["option-right"].tap()
            XCTAssertTrue(app.buttons["next"].waitForExistence(timeout: 5))
            app.buttons["next"].tap()
        }
        XCTAssertTrue(app.staticTexts["8 von 8 richtig"].waitForExistence(timeout: 5))
        shot("09-summary-unlock")
        app.buttons["finishRound"].tap()
        tab("Garage")
        XCTAssertTrue(app.buttons["vehicle-mazda-mx-5-na"].waitForExistence(timeout: 5))
        shot("10-garage")
        tab("Profil")
        shot("11-profile")
    }

    func testBrowseAndTabs() {
        XCTAssertTrue(app.buttons["continueLearning"].waitForExistence(timeout: 20))
        tab("Lernen")
        shot("12-learn")
        app.descendants(matching: .any)["brand-audi"].firstMatch.tap()
        XCTAssertTrue(app.buttons["Audi üben"].waitForExistence(timeout: 5))
        shot("13-brand")
        let car = app.buttons["vehicle-audi-a4-b5"]
        car.scrollIntoView(in: app)
        car.tap()
        let fact = app.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS 'Bauzeit'")).firstMatch
        XCTAssertTrue(fact.waitForExistence(timeout: 5))
        shot("14-vehicle")
        tab("Garage")
        shot("15-garage-empty")
        tab("Werkstatt")
        XCTAssertTrue(app.staticTexts["Hier entsteht deine Werkstatt"].waitForExistence(timeout: 5))
        shot("16-workshop")
    }
}

private extension XCUIElement {
    @MainActor func scrollIntoView(in app: XCUIApplication, attempts: Int = 12) {
        for _ in 0..<attempts where !(exists && isHittable) { app.swipeUp(velocity: .slow) }
    }
}
