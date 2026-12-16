import XCTest

final class WalkthroughTests: XCTestCase {
    @MainActor
    func testWalkthrough() throws {
        let app = XCUIApplication()
        app.launch()
        snapshot("01-home")
    }

    @MainActor
    private func snapshot(_ name: String) {
        let attachment = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
    }
}
