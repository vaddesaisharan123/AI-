import os
import socket
import eel

from ENGINN.features import *
from ENGINN.command import *

def start():

        eel.init(".")

        playAssistantsound()

        def _find_free_port(start_port=8000, max_tries=20):
            for port in range(start_port, start_port + max_tries):
                with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
                    sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
                    if sock.connect_ex(("localhost", port)) != 0:
                        return port
            return start_port


        port = _find_free_port()
        os.system(f'start msedge.exe --app="http://localhost:{port}/Index.html"')

        eel.start('Index.html', mode=None, host='localhost', port=port, block=True)


if __name__ == "__main__":
    start()
