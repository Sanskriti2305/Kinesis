"""Runs Hand_tracking/hand_tracker.py WITHOUT opening its preview window.

The camera and hand tracking keep running exactly as before; only the OpenCV
window calls (imshow / namedWindow / waitKey ...) are turned into no-ops.
Set KINESIS_TRACKER_WINDOW=1 to get the preview window back (handy for debugging).
"""
import os
import runpy
import sys

script = sys.argv[1] if len(sys.argv) > 1 else "hand_tracker.py"

if os.environ.get("KINESIS_TRACKER_WINDOW", "").lower() not in ("1", "true", "yes", "on"):
    try:
        import cv2

        def _noop(*_a, **_k):
            return None

        for name in ("imshow", "namedWindow", "resizeWindow", "moveWindow",
                     "setWindowProperty", "setWindowTitle", "destroyAllWindows",
                     "destroyWindow", "startWindowThread"):
            if hasattr(cv2, name):
                setattr(cv2, name, _noop)
        # waitKey normally also paces the loop and reads the 'q' key; with no
        # window there is no key, so just report "no key pressed".
        cv2.waitKey = lambda *_a, **_k: -1
    except ImportError:
        pass  # opencv missing: the real script will report that itself

sys.path.insert(0, os.path.dirname(os.path.abspath(script)))
sys.argv = [script]
runpy.run_path(script, run_name="__main__")
