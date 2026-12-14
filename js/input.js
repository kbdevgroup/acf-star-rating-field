(function ($) {
    function initialiseField($el) {
        if (!window.starClasses) {
            return;
        }

        const container = $el;
        const starList = $("ul", container);
        const starListItems = $("li", starList);
        const iconType = starListItems[0].children[0].nodeName === "svg" ? "svg" : "i"
        const starListItemStars = $(iconType, starListItems);
        const starField = $("input", container);
        const clearButton = $("a.clear-button", container);
        const allowHalf = (starField.data('allow-half') === 1);
        const emptyClass = window.starClasses[0];
        const halfClass = window.starClasses[1];
        const fullClass = window.starClasses[2];

        starListItems.bind("click mousemove mouseleave", function (e) {
            e.preventDefault();

            const currentVal = starField.val();
            let newVal = 0;
            const starValue = $(this).index();
            newVal = starValue + 1;

            if (allowHalf) {
                const width = $(this).innerWidth();
                const offset = $(this).offset();
                const leftSideClicked = (width / 2) > (e.pageX - offset.left);

                if (leftSideClicked) {
                    newVal = newVal - 0.5;
                }
            }

            clearActiveStarClassesFromList();

            if (e.type === "click") {
                starField.val(newVal);
            } else if (e.type === "mouseleave") {
                starField.val(currentVal);
                newVal = currentVal;
            }

            starListItems.each(function (index) {
                const icon = $(iconType, $(this));
                const starValue = newVal;

                if (index < starValue) {
                    icon.removeClass(emptyClass)
                        .removeClass(halfClass)
                        .addClass(fullClass);

                    if (allowHalf && (index + .5 === starValue)) {
                        icon.removeClass(fullClass);
                        icon.addClass(halfClass);
                    }
                } else {
                    icon.removeClass(fullClass)
                        .removeClass(halfClass);
                    icon.addClass(emptyClass);
                }
            });

            starField.trigger("change");
        });

        starListItems.bind("mouseleave", function (e) {

        });

        clearButton.bind("click", function (e) {
            e.preventDefault();

            clearActiveStarClassesFromList();

            starField.val(0);

            starField.trigger("change");
        });

        function clearActiveStarClassesFromList() {
            starListItemStars
                .removeClass(fullClass)
                .removeClass(halfClass)
                .addClass(emptyClass);
        }
    }

    // Instantiate
    acf.add_action('ready append', function ($el) {
        acf.get_fields({
            type: 'star_rating_field'
        }, $el).each(function () {
            setTimeout(() => {
                initialiseField($(this));
            }, 500);
        });
    });
})(jQuery);
