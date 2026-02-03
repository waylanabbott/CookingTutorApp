// Calculator functionality using jQuery
$(document).ready(function() {
    // Handle calculate button click
    $('#calculateBtn').on('click', function() {
        calculateTotal();
    });

    // Handle Enter key press in hours input
    $('#hours').on('keypress', function(e) {
        if (e.which === 13) { // Enter key
            e.preventDefault();
            calculateTotal();
        }
    });

    // Clear error message when user starts typing
    $('#hours').on('input', function() {
        $('#hoursError').hide();
    });

    function calculateTotal() {
        // Get the values
        var hours = parseFloat($('#hours').val());
        var hourlyRate = parseFloat($('#hourlyRate').val());

        // Hide previous error
        $('#hoursError').hide();

        // Validate input
        if (isNaN(hours) || hours <= 0) {
            $('#hoursError').text('Please enter a valid positive number').show();
            $('#resultSection').hide();
            return;
        }

        // Calculate total
        var total = hours * hourlyRate;

        // Display result
        $('#total').val(total.toFixed(2));
        $('#resultSection').slideDown(300);

        // Add animation to the result
        $('#total').addClass('highlight-result');
        setTimeout(function() {
            $('#total').removeClass('highlight-result');
        }, 1000);
    }
});
