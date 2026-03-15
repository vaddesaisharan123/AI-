$(document).ready(function () {

    if ($.fn.textillate) {
        $('.text').textillate({
            loop: true,
            sync: true,
            in:{
                effect: "bounceIn"
            },
            out:{
                effect: "bounceOut"
            },
        })
    }

    //siri wave
    var siriWave = new SiriWave({
    container: document.getElementById("siri-container"),
    width: 800,
    height: 200,
    style: "ios9",
    amplitude: "1",
    speed: "0.30",
    autostart: true
  });
   // Siri message animation
    if ($.fn.textillate) {
        $('.siri-message').textillate({
            loop: true,
            sync: true,
            in: {
                effect: "fadeInUp",
                sync: true,
            },
            out: {
                effect: "fadeOutUp",
                sync: true,
            },
        });
    }

    //MIC BUTTON CLICK EVENT
      $("#MicBtn").click(function () {

        eel.playAssistantsound()

        $("#Oval").attr("hidden", true);
        $("#siriwave").attr("hidden", false);

        eel.allCommands()()

    });

        function doc_keyUp(e) {
        // this would test for whichever key is 40 (down arrow) and the ctrl key at the same time

        if ((e.key || '').toLowerCase() === 'j' && (e.metaKey || e.ctrlKey)) {
            eel.playAssistantsound()
            $("#Oval").attr("hidden", true);
            $("#siriwave").attr("hidden", false);
            eel.allCommands()()
        }
    }

    document.addEventListener('keyup', doc_keyUp, false);

    function PlayAssistant(message) {
         if (message != "") { 
            $("#Oval").attr("hidden", true); 
            $("#siriwave").attr("hidden", false);
            eel.allCommands(message)();
            $("#chat-box").val("");
            $("#MicBtn").attr("hidden", false); 
            $("#SendBtn").attr("hidden", true);
         }
        }

    
    function ShowHideButton(message) {
        if (message.length == 0) {
            $("#MicBtn").attr('hidden', false);
            $("#SendBtn").attr('hidden', true);
        }
        else {
            $("#MicBtn").attr('hidden', true);
            $("#SendBtn").attr('hidden', false);
        }
    }
    $("#chat-box").keyup(function () {

    let message = $("#chat-box").val();
    ShowHideButton(message)

    });

    $("#SendBtn").click(function () {

        let message = $("#chat-box").val()
        PlayAssistant(message)
        


    });
    
$("#chat-box").keydown(function (e) {
    if (e.key === "Enter" || e.which === 13) {
        e.preventDefault();
        let message = $("#chat-box").val();
        PlayAssistant(message);
    }
});




});









