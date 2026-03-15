import threading


def listen_hotword():
    print("Hotword thread is running")
    from ENGINN.features import hotword
    hotword()


if __name__ == "__main__":
    # Main thread -> eel.start() via main.start()
    from main import start

    # Background thread -> hotword()
    hotword_thread = threading.Thread(target=listen_hotword, daemon=True)
    hotword_thread.start()

    print("Main thread is running")
    start()
    print("system stop")


