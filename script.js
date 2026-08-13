document.addEventListener('DOMContentLoaded', function () {

    const heroSection = document.getElementById('csc-hero');

    if (!heroSection) return;


    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    heroSection.classList.add('csc-visible');

                    observer.unobserve(heroSection);

                }

            });

        },

        {
            threshold: 0.15
        }

    );


    observer.observe(heroSection);

});

document.addEventListener("DOMContentLoaded", function () {

    const section = document.getElementById("csc-about");

    if (!section) return;

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    section.classList.add("csc-visible");

                    observer.unobserve(section);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    observer.observe(section);

});

document.addEventListener("DOMContentLoaded", function () {

    const coursesSection =
        document.getElementById("csc-courses");

    if (!coursesSection) return;


    const observer =
        new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        coursesSection.classList.add(
                            "csc-courses-visible"
                        );

                        observer.unobserve(coursesSection);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );


    observer.observe(coursesSection);

});

