jQuery(document).ready(function($){

    $(document).on('click', '#ultimate-audio-streaming-welcome-notice .notice-dismiss', function(){

        $.ajax({
            type: 'POST',
            url: ajaxurl,
            data: {
                action: 'ultimate_audio_streaming_dismiss_notice'
            }
        });

    });

});