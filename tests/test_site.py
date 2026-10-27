import unittest
from pathlib import Path
from server import SiteHandler

class SiteTests(unittest.TestCase):
    def test_direct_navigation_maps_to_home_page(self):
        for path in ['/article', '/courses', '/about', '/cart', '/checkout', '/course/view/id/148']:
            with self.subTest(path=path):
                self.assertEqual(SiteHandler.resolve(path), Path(__file__).resolve().parents[1] / 'index.html')

    def test_unknown_path_not_mapped(self):
        self.assertIsNone(SiteHandler.resolve('/does-not-exist'))

if __name__ == '__main__': unittest.main()
