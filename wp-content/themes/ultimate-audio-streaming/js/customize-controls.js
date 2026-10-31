( function( api ) {

	// Extends our custom "ultimate-audio-streaming" section.
	api.sectionConstructor['ultimate-audio-streaming'] = api.Section.extend( {

		// No events for this type of section.
		attachEvents: function () {},

		// Always make the section active.
		isContextuallyActive: function () {
			return true;
		}
	} );

} )( wp.customize );

(function ($) {
    function ResetDemoSettings() {
        if (!confirm("Are you sure you want to reset demo import settings?")) return;

        $.post(ajaxurl, { action: 'ultimate_audio_streaming_reset_demo_import_settings' }, function () {
            location.reload();
        });
    }

    window.ResetDemoSettings = ResetDemoSettings;
})(jQuery);

(function ($, wp) {
    function ResetGlobalColor() {
        if (confirm("Are you sure you want to reset global color settings?")) {
            wp.customize.instance("ultimate_audio_streaming_first_color").set("#B2298E");
			wp.customize.instance("ultimate_audio_streaming_second_color").set("#492AD0");
        }
    }

    window.ResetGlobalColor = ResetGlobalColor;
})(jQuery, wp);
