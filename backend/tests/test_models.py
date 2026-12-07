import unittest
from app.payload import norm_model, like_escape, group_models


class T(unittest.TestCase):
    def test_norm_model(self):
        self.assertEqual(norm_model("  Honor   X7d "), "Honor X7d")
        self.assertIsNone(norm_model("   "))
        self.assertIsNone(norm_model(None))

    def test_like_escape_has_no_wildcards(self):
        self.assertEqual(like_escape("Redmi_Note 13%"), "Redmi\\_Note 13\\%")
        self.assertEqual(like_escape("a\\b"), "a\\\\b")

    def test_group_models_ignores_case_and_spaces(self):
        g = group_models(["Honor X7d", "honor  x7d", "Galaxy A15", None, " ", "HONOR X7D"])
        self.assertEqual(g, [{"model": "Galaxy A15", "count": 1}, {"model": "HONOR X7D", "count": 3}])

    def test_group_models_sorted_a_to_z(self):
        self.assertEqual([e["model"] for e in group_models(["oppo", "Apple", "Nokia"])], ["Apple", "Nokia", "oppo"])



class Sajalni(unittest.TestCase):
    def test_only_three_statuses(self):
        from app.payload import saj_of
        self.assertEqual(saj_of("autorise"), "autorise")
        self.assertEqual(saj_of("bloque"), "non_autorise")  # "Bloqué" is now "Non autorisé"
        self.assertEqual(saj_of("non_autorise"), "non_autorise")
        for x in ("a_verifier", "enregistre_temporairement", "erreur", None, ""):
            self.assertIsNone(saj_of(x))  # = À vérifier

    def test_edit_phone_saves_bloque_as_non_autorise(self):
        from app.schemas import DeviceIn
        self.assertEqual(DeviceIn(category="parallele", serial_number="A1", sajalni_status="bloque").sajalni_status, "non_autorise")
        self.assertIsNone(DeviceIn(category="parallele", serial_number="A1", sajalni_status="").sajalni_status)

if __name__ == "__main__":
    unittest.main()
