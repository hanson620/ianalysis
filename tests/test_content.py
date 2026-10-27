import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
APP = (ROOT / 'app.mjs').read_text(encoding='utf-8')


class ContentTests(unittest.TestCase):
    def test_course_guide_is_sourced_and_distinguishes_prototype(self):
        self.assertIn('原站公開介紹', APP)
        self.assertIn('https://www.ianalysis.com.tw/course/view/id/148', APP)
        for heading in ('第一季｜攻擊是什麼？', '第二季｜攻擊不是什麼。', '第三季｜攻擊如何運用？'):
            with self.subTest(heading=heading):
                self.assertIn(heading, APP)
        self.assertIn('不代表原站實際售價', APP)

    def test_about_page_does_not_claim_official_bio(self):
        self.assertIn('不是原站的官方自述', APP)
        self.assertIn('原站核對售價', APP)
    def test_home_keeps_only_primary_sections(self):
        home = APP.split('function home() {', 1)[1].split('function coursesPage()', 1)[0]
        self.assertIn('courses.slice(0, 2).map(courseCard)', home)
        self.assertIn('瀏覽所有課程', home)
        self.assertIn('閱讀課程導讀', home)
        self.assertNotIn('intro-strip', home)
        self.assertNotIn('closing-section', home)
        self.assertNotIn('SCROLL TO EXPLORE', home)


if __name__ == '__main__':
    unittest.main()
