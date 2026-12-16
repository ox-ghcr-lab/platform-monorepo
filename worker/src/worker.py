import subprocess
import sys

import requests
import yaml

job = yaml.load(requests.get(sys.argv[1], verify=False).text, Loader=yaml.Loader)
subprocess.call(job["command"], shell=True)
