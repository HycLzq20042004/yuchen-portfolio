"""WebDriver regression checks for the public portfolio. Run via Live browser checks."""

import os
import shutil
import unittest
from pathlib import Path

from selenium import webdriver
from selenium.webdriver import ActionChains, Keys
from selenium.webdriver.common.by import By
from selenium.webdriver.firefox.service import Service as FirefoxService
from selenium.webdriver.safari.service import Service as SafariService
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import Select, WebDriverWait


SITE = "https://hyclzq20042004.github.io/yuchen-portfolio/"


class Portfolio(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        if os.environ["BROWSER"] == "Safari":
            cls.driver = webdriver.Safari(service=SafariService("/usr/bin/safaridriver"))
        else:
            cls.driver = webdriver.Firefox(service=FirefoxService(shutil.which("geckodriver")))
        cls.addClassCleanup(cls.driver.quit)
        cls.wait = WebDriverWait(cls.driver, 8, poll_frequency=0.15)
        caps = cls.driver.capabilities
        print(caps["browserName"], caps["browserVersion"], caps["platformName"], SITE)
        cls.driver.set_window_size(1280, 880)

    def setUp(self):
        self.driver.get("about:blank")
        self.driver.get(SITE)
        self.visible(".simulation-link")
        print(self.js("return [innerWidth, innerHeight, document.querySelector('script[src]').src]"))

    def js(self, source, *args):
        return self.driver.execute_script(source, *args)

    def visible(self, selector):
        return self.wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, selector)))

    def click(self, selector):
        elem = self.visible(selector)
        self.js("arguments[0].scrollIntoView({block:'center', behavior:'instant'})", elem)
        elem.click()

    def text_is(self, selector, text):
        self.wait.until(EC.text_to_be_present_in_element((By.CSS_SELECTOR, selector), text),
                        f"{selector} should display {text}")

    def capture(self, name):
        folder = Path(os.environ["SCREENSHOTS"])
        folder.mkdir(exist_ok=True, parents=True)
        self.driver.save_screenshot(str(folder / (name + ".png")))

    def tearDown(self):
        print(self.driver.current_url, "focus:", self.js(
            "return [document.activeElement.tagName, document.activeElement.className]"))
        self.capture(self._testMethodName)
        self.assertLessEqual(self.js("return document.documentElement.scrollWidth - innerWidth"), 1)

    def test_robot(self):
        self.click(".simulation-link")
        self.click(".sim-modes button:nth-child(2)")
        self.click(".sim-actions button:last-child")
        canvas = self.visible(".sim-canvas")
        self.assertEqual(canvas, self.driver.switch_to.active_element)
        count = int(self.visible(".sim-status b").text)
        canvas.send_keys("r", Keys.ENTER)
        self.text_is(".sim-data", "闭合")
        canvas.send_keys(Keys.ARROW_RIGHT)
        self.capture("carrying")
        # Table starts at (8%, 58%) and spans (84%, 33%) of the canvas.
        w, h = canvas.size["width"], canvas.size["height"]
        ActionChains(self.driver).move_to_element_with_offset(
            canvas, round(w * 0.21), round(h * 0.2516)).click().perform()
        self.text_is(".sim-status", "放置成功")
        self.assertEqual(int(self.visible(".sim-status b").text), count + 1)
        print("Placed", count, "->", count + 1)
        self.capture("placed")
        self.click(".sim-modes button:last-child")
        self.visible(".sim-depth")

    def test_projects(self):
        self.click(".intro-actions a[href='#projects']")
        self.click(".view-switch button:last-child")
        self.click(".project-query input")
        self.visible(".project-query input").send_keys("piper")
        self.wait.until(lambda d: len(d.find_elements(By.CSS_SELECTOR, ".list .work-card")) == 3)
        self.capture("projects")
        self.visible(".project-query input").send_keys(Keys.ENTER)
        self.text_is(".case-title", "PiPER")
        self.click('[aria-label="下一张"]')
        self.text_is(".case-gallery figcaption", "2 /")
        self.capture("gallery")
        self.click(".case-zoom")
        self.click('[aria-label="放大一级"]')
        self.text_is(".case-photo-controls", "200%")
        ActionChains(self.driver).send_keys("0").perform()
        self.text_is(".case-photo-controls", "100%")
        self.click('[aria-label="关闭大图"]')
        self.visible(".case-dialog:not(.expanded) .case-gallery")
        self.text_is(".case-gallery figcaption", "2 /")
        self.click('[aria-label="关闭项目"]')
        self.wait.until(EC.invisibility_of_element_located((By.CSS_SELECTOR, "dialog[open]")))
        self.assertEqual(self.visible(".project-query input").get_property("value"), "piper")

    def test_image_anchor(self):
        self.driver.get(SITE + "#projects/piper-robotics")
        self.click(".case-zoom")
        image = self.visible(".expanded .case-zoom img")
        self.wait.until(lambda d: image.get_property("naturalWidth") > 0)
        ActionChains(self.driver).move_to_element_with_offset(image, 50, 64).click().perform()
        self.text_is(".case-photo-controls", "200%")
        offset = self.js("return new DOMMatrix(getComputedStyle(arguments[0]).transform).m42", image)
        print("Image offset", offset)
        self.assertLess(offset, -10, "Off-centre pointer zoom should preserve the selected point")

    def test_chart(self):
        self.click(".intro-actions a[href='#markets']")
        self.click(".stock-search input")
        self.visible(".stock-search input").send_keys("AAPL", Keys.ENTER)
        self.text_is(".stock-name h2", "AAPL")
        self.click('[aria-label="K 线"]')
        day = self.visible(".market-player input").get_property("value")
        self.click('[aria-label="上一交易日"]')
        self.assertEqual(int(self.visible(".market-player input").get_property("value")), int(day) - 1)
        Select(self.driver.find_element(By.CSS_SELECTOR, ".compare-select select")).select_by_value("NVDA")
        self.text_is(".chart-legend", "NVDA")
        chart = self.visible(".mc-chart")
        ActionChains(self.driver).move_to_element_with_offset(chart, -135, 0).click_and_hold().move_by_offset(240, 12).release().perform()
        self.text_is(".chart-legend", "选区涨跌")
        self.text_is(".chart-clear", "交易日")
        print(self.visible(".chart-legend").text, self.visible(".chart-clear").text)
        self.capture("range")
        chart.send_keys(Keys.ESCAPE)
        self.click(".chart-legend button")
        self.visible('[aria-label="K 线"][aria-pressed="true"]')

    def test_stock_keys(self):
        self.driver.get(SITE + "#markets")
        self.click(".stock-row:nth-child(2) .stock-item")
        self.text_is(".stock-name h2", "AAPL")
        ActionChains(self.driver).send_keys(Keys.ARROW_DOWN, Keys.ENTER).perform()
        self.text_is(".stock-name h2", "TSLA")


if __name__ == "__main__":
    unittest.main(verbosity=2)
