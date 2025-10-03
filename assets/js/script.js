(function ($) {

	"use strict";


	//Hide Loading Box (Preloader)
	function handlePreloader() {
		if ($('.preloader').length) {
			$('.preloader').delay(200).fadeOut(500);
		}
	}


	//Update Header Style and Scroll to Top
	// function headerStyle() {
	// 	if ($('.main-header').length) {
	// 		var windowpos = $(window).scrollTop();
	// 		var siteHeader = $('.main-header');
	// 		var scrollLink = $('.scroll-to-top');
	// 		if (windowpos >= 200) {
	// 			siteHeader.addClass('fixed-header');
	// 			scrollLink.fadeIn(300);
	// 		} else {
	// 			siteHeader.removeClass('fixed-header');
	// 			scrollLink.fadeOut(300);
	// 		}
	// 	}
	// }

	// headerStyle();

	//Update Header Style and Scroll to Top
	function headerSticky() {
		if ($('.header-style-one').length) {
			var Windowpos = $(window).scrollTop();
			var Mheader = $('.header-style-one');
			var MsLiderHeight = $('.main-slider').height();
			if (Windowpos >= MsLiderHeight) {
				Mheader.addClass('sticked-header');
			} else {
				Mheader.removeClass('sticked-header');
			}
		}
	}

	headerSticky();

	//Submenu Dropdown Toggle
	if ($('.main-header li.dropdown ul').length) {
		$('.main-header .navigation li.dropdown').append('<div class="dropdown-btn"><span class="fa fa-angle-down"></span></div>');

	}

	//Mobile Nav Hide Show
	if ($('.mobile-menu').length) {


		var mobileMenuContent = $('.main-header .menu-area .main-menu').html();
		$('.mobile-menu .menu-box .menu-outer').append(mobileMenuContent);
		$('.sticky-header .main-menu').append(mobileMenuContent);

		//Dropdown Button
		$('.mobile-menu li.dropdown .dropdown-btn').on('click', function () {
			$(this).toggleClass('open');
			$(this).prev('ul').slideToggle(500);
		});
		//Dropdown Button
		$('.mobile-menu li.dropdown .dropdown-btn').on('click', function () {
			$(this).prev('.megamenu').slideToggle(900);
		});
		//Menu Toggle Btn
		$('.mobile-nav-toggler').on('click', function () {
			$('body').addClass('mobile-menu-visible');
		});

		//Menu Toggle Btn
		$('.mobile-menu .menu-backdrop,.mobile-menu .close-btn').on('click', function () {
			$('body').removeClass('mobile-menu-visible');
		});
	}

	//Fact Counter + Text Count
	if ($('.count-box').length) {
		$('.count-box').appear(function () {

			var $t = $(this),
				n = $t.find(".count-text").attr("data-stop"),
				r = parseInt($t.find(".count-text").attr("data-speed"), 10);

			if (!$t.hasClass("counted")) {
				$t.addClass("counted");
				$({
					countNum: $t.find(".count-text").text()
				}).animate({
					countNum: n
				}, {
					duration: r,
					easing: "linear",
					step: function () {
						$t.find(".count-text").text(Math.floor(this.countNum));
					},
					complete: function () {
						$t.find(".count-text").text(this.countNum);
					}
				});
			}

		}, { accY: 0 });
	}


	const circularProgress = document.querySelectorAll(".circular-progress");

	Array.from(circularProgress).forEach((progressBar) => {
		const progressValue = progressBar.querySelector(".percentage");
		const innerCircle = progressBar.querySelector(".inner-circle");
		let startValue = 0,
			endValue = Number(progressBar.getAttribute("data-percentage")),
			speed = 50,
			progressColor = progressBar.getAttribute("data-progress-color");

		const progress = setInterval(() => {
			startValue++;
			progressValue.textContent = `${startValue}%`;
			progressValue.style.color = `${progressColor}`;

			innerCircle.style.backgroundColor = `${progressBar.getAttribute(
				"data-inner-circle-color"
			)}`;

			progressBar.style.background = `conic-gradient(${progressColor} ${startValue * 3.6
				}deg,${progressBar.getAttribute("data-bg-color")} 0deg)`;
			if (startValue === endValue) {
				clearInterval(progress);
			}
		}, speed);
	});


	//Accordion Box
	if ($('.accordion-box').length) {
		// Attach a click event handler to elements with class 'acc-btn' inside '.accordion-box'
		$(".accordion-box").on('click', '.accord-btn', function () {
			// Get the outer accordion box and the specific accordion associated with the clicked button
			var outerBox = $(this).closest('.accordion-box');
			var target = $(this).closest('.accordion');

			// Check if the clicked button does not have the class 'active'
			if (!$(this).hasClass('active')) {
				// Remove the 'active' class from all accordion buttons within the same accordion box
				outerBox.find('.accordion .accord-btn').removeClass('active');
			}

			// Check if the next '.acc-content' element is visible
			if ($(this).next('.accord-content').is(':visible')) {
				return false; // Prevent further action if it's visible
			} else {
				// Add the 'active' class to the clicked button
				$(this).addClass('active');

				// Remove the 'active-block' class from all '.accordion' elements within the same accordion box
				outerBox.find('.accordion').removeClass('active-block');

				// Slide up all '.acc-content' elements within the accordion box
				outerBox.find('.accordion .accord-content').slideUp(300);

				// Add the 'active-block' class to the specific '.accordion'
				target.addClass('active-block');

				// Slide down the next '.acc-content' element
				$(this).next('.accord-content').slideDown(300);
			}
		});
	}


	// Progress Bar
	if ($('.count-bar').length) {
		$('.count-bar').appear(function () {
			var el = $(this);
			var percent = el.data('percent');
			$(el).css('width', percent).addClass('counted');
		}, { accY: -50 });
	}
	//Product Tabs
	if ($('.project-tab').length) {
		$('.project-tab .product-tab-btns .p-tab-btn').on('click', function (e) {
			e.preventDefault();
			var target = $($(this).attr('data-tab'));

			if ($(target).hasClass('actve-tab')) {
				return false;
			} else {
				$('.project-tab .product-tab-btns .p-tab-btn').removeClass('active-btn');
				$(this).addClass('active-btn');
				$('.project-tab .p-tabs-content .p-tab').removeClass('active-tab');
				$(target).addClass('active-tab');
			}
		});
	}

	// 6 pieChart RoundCircle
	function expertizeRoundCircle() {
		var rounderContainer = $('.piechart');
		if (rounderContainer.length) {
			rounderContainer.each(function () {
				var Self = $(this);
				var value = Self.data('value');
				var size = Self.parent().width();
				var color = Self.data('fg-color');

				Self.find('span').each(function () {
					var expertCount = $(this);
					expertCount.appear(function () {
						expertCount.countTo({
							from: 1,
							to: value * 100,
							speed: 3000
						});
					});

				});
				Self.appear(function () {
					Self.circleProgress({
						value: value,
						size: 100,
						thickness: 8,
						emptyFill: '#f2f2f2',
						animation: {
							duration: 3000
						},
						fill: {
							color: color
						}
					});
				});
			});
		};
	}


	// 6 pieChart RoundCircle
	function expertizeRoundCircle2() {
		var rounderContainer = $('.piechart_2');
		if (rounderContainer.length) {
			rounderContainer.each(function () {
				var Self = $(this);
				var value = Self.data('value');
				var size = Self.parent().width();
				var color = Self.data('fg-color');

				Self.find('span').each(function () {
					var expertCount = $(this);
					expertCount.appear(function () {
						expertCount.countTo({
							from: 1,
							to: value * 100,
							speed: 3000
						});
					});

				});
				Self.appear(function () {
					Self.circleProgress({
						value: value,
						size: 130,
						thickness: 8,
						emptyFill: '#f2f2f2',
						animation: {
							duration: 3000
						},
						fill: {
							color: color
						}
					});
				});
			});
		};
	}


	// $(document).ready(function () {
	// 	$('select:not(.ignore)').niceSelect();
	// });

	// // banner-carousel
	// if ($('.banner-carousel').length) {
	// 	$('.banner-carousel').owlCarousel({
	// 		loop: true,
	// 		margin: 0,
	// 		nav: true,
	// 		animateOut: 'fadeOut',
	// 		animateIn: 'fadeIn',
	// 		active: true,
	// 		smartSpeed: 1000,
	// 		autoplay: 6000,
	// 		navText: [],
	// 		responsive: {
	// 			0: {
	// 				items: 1
	// 			},
	// 			600: {
	// 				items: 1
	// 			},
	// 			800: {
	// 				items: 1
	// 			},
	// 			1024: {
	// 				items: 1
	// 			}
	// 		}
	// 	});
	// }

	// three-item-carousel
	if ($('.three-item-carousel').length) {
		$('.three-item-carousel').owlCarousel({
			loop: true,
			margin: 30,
			nav: true,
			smartSpeed: 500,
			autoplay: 1000,
			navText: ['<span class="icon-6"></span>', '<span class="icon-7"></span>'],
			responsive: {
				0: {
					items: 1
				},
				480: {
					items: 1
				},
				600: {
					items: 2
				},
				800: {
					items: 2
				},
				1200: {
					items: 3
				}

			}
		});
	}

	//Project Carousel
	if ($('.project-carousel').length) {
		$('.project-carousel').owlCarousel({
			loop: true,
			margin: 30,
			nav: true,
			smartSpeed: 700,
			autoplay: 5000,
			navText: ['<span class="fa fa-angle-left"></span>', '<span class="fa fa-angle-right"></span>'],
			responsive: {
				0: {
					items: 1
				},
				600: {
					items: 2
				},
				800: {
					items: 2
				},
				1024: {
					items: 3
				},
				1200: {
					items: 4
				},
				1400: {
					items: 4
				},
				1600: {
					items: 4
				}
			}
		});
	}

	//Five Item Carousel
	if ($('.five-item-carousel').length) {
		$('.five-item-carousel').owlCarousel({
			loop: true,
			margin: 0,
			nav: true,
			smartSpeed: 700,
			autoplay: 5000,
			navText: ['<span class="fa fa-angle-left"></span>', '<span class="fa fa-angle-right"></span>'],
			responsive: {
				0: {
					items: 1
				},
				600: {
					items: 2
				},
				800: {
					items: 3
				},
				1024: {
					items: 4
				},
				1200: {
					items: 5
				},
				1400: {
					items: 5
				}
			}
		});
	}



	//Sponsors Carousel
	if ($('.sponsors-carousel').length) {
		$('.sponsors-carousel').owlCarousel({
			loop: true,
			margin: 30,
			nav: true,
			smartSpeed: 500,
			autoplay: 5000,
			navText: ['<span class="fa fa-angle-left"></span>', '<span class="fa fa-angle-right"></span>'],
			responsive: {
				0: {
					items: 1
				},
				600: {
					items: 2
				},
				800: {
					items: 3
				},
				1024: {
					items: 4
				},
				1200: {
					items: 4
				}
			}
		});
	}


	//Sponsors Carousel Two
	if ($('.sponsors-carousel-two').length) {
		$('.sponsors-carousel-two').owlCarousel({
			loop: true,
			margin: 30,
			nav: true,
			smartSpeed: 500,
			autoplay: 5000,
			navText: ['<span class="fa fa-angle-left"></span>', '<span class="fa fa-angle-right"></span>'],
			responsive: {
				0: {
					items: 1
				},
				400: {
					items: 2
				},
				600: {
					items: 3
				},
				800: {
					items: 4
				},
				1024: {
					items: 5
				},
				1200: {
					items: 5
				}
			}
		});
	}


	//Single Item Carousel
	if ($('.single-item-carousel').length) {
		$('.single-item-carousel').owlCarousel({
			loop: true,
			margin: 0,
			nav: true,
			smartSpeed: 700,
			autoplay: 4000,
			navText: ['<span class="fa fa-angle-left"></span>', '<span class="fa fa-angle-right"></span>'],
			responsive: {
				0: {
					items: 1
				},
				600: {
					items: 1
				},
				800: {
					items: 1
				},
				1024: {
					items: 1
				},
				1200: {
					items: 1
				}
			}
		});
	}


	//Two Item Carousel
	if ($('.two-item-carousel').length) {
		var twoItemCarousel = new Swiper('.two-item-carousel', {
			preloadImages: false,
			loop: true,
			grabCursor: true,
			centeredSlides: false,
			resistance: true,
			resistanceRatio: 0.6,
			slidesPerView: 2,
			speed: 1400,
			spaceBetween: 30,
			parallax: false,
			effect: "slide",
			active: 'active',
			autoplay: {
				delay: 800000000000,
				disableOnInteraction: false
			},
			navigation: {
				nextEl: '.slider-button-next',
				prevEl: '.slider-button-prev',
			},
			breakpoints: {
				991: {
					slidesPerView: 1,
				},
				640: {
					slidesPerView: 1,
				},
			}
		});
	}


	//Testimonial Carousel
	if ($('.testimonial-carousel').length) {
		$('.testimonial-carousel').owlCarousel({
			loop: true,
			margin: 200,
			nav: true,
			smartSpeed: 700,
			autoplay: 4000,
			navText: ['<span class="fa fa-angle-left"></span>', '<span class="fa fa-angle-right"></span>'],
			responsive: {
				0: {
					items: 1
				},
				600: {
					items: 1,
					margin: 0
				},
				800: {
					items: 2,
					margin: 30
				},
				1024: {
					items: 2,
					margin: 80
				},
				1200: {
					items: 2
				}
			}
		});
	}


	//Three Item Carousel
	if ($('.three-item-carousel').length) {
		$('.three-item-carousel').owlCarousel({
			loop: true,
			margin: 30,
			nav: true,
			smartSpeed: 700,
			autoplay: 4000,
			navText: ['<span class="fa fa-angle-left"></span>', '<span class="fa fa-angle-right"></span>'],
			responsive: {
				0: {
					items: 1
				},
				500: {
					items: 1
				},
				800: {
					items: 2
				},
				1024: {
					items: 3
				},
				1200: {
					items: 3
				}
			}
		});
	}


	//Project Single Carousel
	if ($('.project-single-carousel').length) {
		$('.project-single-carousel').owlCarousel({
			loop: true,
			margin: 0,
			nav: true,
			smartSpeed: 700,
			autoplay: 4000,
			navText: ['<span class="fa fa-angle-left"></span>', '<span class="fa fa-angle-right"></span>'],
			responsive: {
				0: {
					items: 1
				},
				600: {
					items: 2
				},
				800: {
					items: 2
				},
				1024: {
					items: 3
				},
				1200: {
					items: 3
				}
			}
		});
	}


	//Four Item Carousel
	if ($('.four-item-carousel').length) {
		$('.four-item-carousel').owlCarousel({
			loop: true,
			margin: 0,
			nav: true,
			smartSpeed: 700,
			autoplay: 4000,
			navText: ['<span class="fa fa-angle-left"></span>', '<span class="fa fa-angle-right"></span>'],
			responsive: {
				0: {
					items: 1
				},
				600: {
					items: 2
				},
				800: {
					items: 2
				},
				1024: {
					items: 3
				},
				1200: {
					items: 4
				}
			}
		});
	}


	//Recent Work Carousel
	if ($('.recent-work-carousel').length) {
		$('.recent-work-carousel').owlCarousel({
			loop: true,
			margin: 30,
			nav: true,
			smartSpeed: 700,
			autoplay: 4000,
			navText: ['<span class="fa fa-angle-left"></span>', '<span class="fa fa-angle-right"></span>'],
			responsive: {
				0: {
					items: 1
				},
				600: {
					items: 2
				},
				800: {
					items: 2
				},
				1024: {
					items: 3
				},
				1200: {
					items: 4
				}
			}
		});
	}
	//Tabs Box
	if ($('.tabs-box').length) {
		$('.tabs-box .tab-buttons .tab-btn').on('click', function (e) {
			e.preventDefault();
			var target = $($(this).attr('data-tab'));

			if ($(target).is(':visible')) {
				return false;
			} else {
				target.parents('.tabs-box').find('.tab-buttons').find('.tab-btn').removeClass('active-btn');
				$(this).addClass('active-btn');
				target.parents('.tabs-box').find('.tabs-content').find('.tab').fadeOut(0);
				target.parents('.tabs-box').find('.tabs-content').find('.tab').removeClass('active-tab');
				$(target).fadeIn(100);
				$(target).addClass('active-tab');
			}
		});
	}

	//Sortable Masonary with Filters
	function enableMasonry() {
		if ($('.sortable-masonry').length) {

			var winDow = $(window);
			// Needed variables
			var $container = $('.sortable-masonry .items-container');
			var $filter = $('.filter-btns');

			$container.isotope({
				filter: '*',
				masonry: {
					columnWidth: '.masonry-item.small-column'
				},
				animationOptions: {
					duration: 500,
					easing: 'linear'
				}
			});


			// Isotope Filter 
			$filter.find('li').on('click', function () {
				var selector = $(this).attr('data-filter');

				try {
					$container.isotope({
						filter: selector,
						animationOptions: {
							duration: 500,
							easing: 'linear',
							queue: false
						}
					});
				} catch (err) {

				}
				return false;
			});


			winDow.on('resize', function () {
				var selector = $filter.find('li.active').attr('data-filter');

				$container.isotope({
					filter: selector,
					animationOptions: {
						duration: 500,
						easing: 'linear',
						queue: false
					}
				});
			});


			var filterItemA = $('.filter-btns li');

			filterItemA.on('click', function () {
				var $this = $(this);
				if (!$this.hasClass('active')) {
					filterItemA.removeClass('active');
					$this.addClass('active');
				}
			});
		}
	}

	enableMasonry();




	// Circle Progress Bar
	$(".progress").each(function () {
		var $bar = $(this).find(".bar");
		var $val = $(this).find("span");
		var perc = parseInt($val.text(), 10);
		$({ p: 0 }).animate({ p: perc }, {
			duration: 3000,
			easing: "swing",
			step: function (p) {
				$bar.css({
					transform: "rotate(" + (45 + (p * 1.8)) + "deg)", // 100%=180° so: ° = % * 1.8
					// 45 is to add the needed rotation to have the green borders at the bottom
				});
				$val.text(p | 0);
			}
		});
	});


	//Search Popup
	if ($('#search-popup').length) {

		//Show Popup
		$('.search-toggler').on('click', function () {
			$('#search-popup').addClass('popup-visible');
		});
		$(document).keydown(function (e) {
			if (e.keyCode === 27) {
				$('#search-popup').removeClass('popup-visible');
			}
		});
		//Hide Popup
		$('.close-search,.search-popup .overlay-layer').on('click', function () {
			$('#search-popup').removeClass('popup-visible');
		});
	}

	//LightBox / Fancybox
	if ($('.lightbox-image').length) {
		$('.lightbox-image').fancybox({
			openEffect: 'fade',
			closeEffect: 'fade',
			helpers: {
				media: {}
			}
		});
	}


	//Contact Form Validation
	if ($('#contact-form').length) {
		$('#contact-form').validate({
			rules: {
				username: {
					required: true
				},
				email: {
					required: true,
					email: true
				},
				phone: {
					required: true
				},
				subject: {
					required: true
				},
				message: {
					required: true
				}
			}
		});
	}

	window.dataLayer = window.dataLayer || [];
	function gtag() { dataLayer.push(arguments); }
	gtag('js', new Date());

	gtag('config', 'UA-80520768-2');
	window.dataLayer = window.dataLayer || [];
	function gtag() { dataLayer.push(arguments); }
	gtag('js', new Date());

	gtag('config', 'G-2BMVGTJJG1');

	//Progress Bar
	if ($('.progress-line').length) {
		$('.progress-line').appear(function () {
			var el = $(this);
			var percent = el.data('width');
			$(el).css('width', percent + '%');
		}, { accY: 0 });
	}

	// Scroll to a Specific Div
	if ($('.scroll-to-target').length) {
		$(".scroll-to-target").on('click', function () {
			var target = $(this).attr('data-target');
			// animate
			$('html, body').animate({
				scrollTop: $(target).offset().top
			}, 1500);

		});
	}


	// Elements Animation
	if ($('.wow').length) {
		var wow = new WOW(
			{
				boxClass: 'wow',      // animated element css class (default is wow)
				animateClass: 'animated', // animation css class (default is animated)
				offset: 0,          // distance to the element when triggering the animation (default is 0)
				mobile: false,       // trigger animations on mobile devices (default is true)
				live: true       // act on asynchronously loaded content (default is true)
			}
		);
		wow.init();
	}


	/* ==========================================================================
	   When document is Scrollig, do
	   ========================================================================== */

	$(window).on('scroll', function () {
		// headerStyle();
		headerSticky();
	});

	/* ==========================================================================
	   When document is loading, do
	   ========================================================================== */

	$(window).on('load', function () {
		handlePreloader();
		headerSticky();
		enableMasonry();
	});


	document.addEventListener("DOMContentLoaded", function () {
		// Function to handle form submission and validation
		function setupContactForm(formId, submitBtnId) {
			const form = document.getElementById(formId);
			const submitBtn = document.getElementById(submitBtnId);

			if (!form || !submitBtn) return;

			// Clear error class when typing in the fields
			form.querySelectorAll('input, textarea').forEach(input => {
				input.addEventListener('input', function () {
					input.classList.remove("is-invalid");
					const feedback = input.closest('.form-group').querySelector('.invalid-feedback');
					if (feedback) feedback.style.display = 'none'; // Hide the feedback message
				});
			});

			form.addEventListener("submit", function (e) {
				e.preventDefault();

				// Get form values
				const name = form.querySelector('[name="name"]');
				const email = form.querySelector('[name="email"]');
				const mobile = form.querySelector('[name="mobile"]');
				const countryCode = form.querySelector('[name="countryCode"]');
				const message = form.querySelector('[name="message"]');

				let valid = true;

				// Validation Regular Expressions
				const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
				const mobileRegexIn = /^[6-9]\d{9}$/;  // India mobile number regex
				const mobileRegexUs = /^[2-9]{1}[0-9]{9}$/;  // US mobile number regex

				// Remove existing error styles
				[name, email, mobile].forEach(input => {
					input.classList.remove("is-invalid");
					let feedback = input.closest('.form-group').querySelector('.invalid-feedback');
					if (feedback) feedback.style.display = 'none';
				});

				// Validate Name
				if (!name?.value.trim()) {
					name.classList.add("is-invalid");
					let feedback = name.closest('.form-group').querySelector('.invalid-feedback');
					if (!feedback) {
						// Create and append feedback message if not already present
						feedback = document.createElement('div');
						feedback.classList.add('invalid-feedback');
						feedback.innerText = 'Name is required.';
						name.closest('.form-group').appendChild(feedback);
					}
					feedback.style.display = 'block';
					valid = false;
				}

				// Validate Email
				if (!emailRegex.test(email?.value)) {
					email.classList.add("is-invalid");
					let feedback = email.closest('.form-group').querySelector('.invalid-feedback');
					if (!feedback) {
						// Create and append feedback message if not already present
						feedback = document.createElement('div');
						feedback.classList.add('invalid-feedback');
						feedback.innerText = 'Please enter a valid email address.';
						email.closest('.form-group').appendChild(feedback);
					}
					feedback.style.display = 'block';
					valid = false;
				}

				// Validate Mobile Number based on selected country code
				let mobileValid = false;
				mobileValid = mobileRegexIn.test(mobile.value);


				if (!mobileValid) {
					mobile.classList.add("is-invalid");
					let feedback = mobile.closest('.form-group').querySelector('.invalid-feedback');
					if (!feedback) {
						// Create and append feedback message if not already present
						feedback = document.createElement('div');
						feedback.classList.add('invalid-feedback');
						feedback.innerText = 'Please enter a valid mobile number.';
						mobile.closest('.form-group').appendChild(feedback);
					}
					feedback.style.display = 'block';
					valid = false;
				}

				// If the form is not valid, stop submission
				if (!valid) return;

				// Disable submit button and change text while submitting
				submitBtn.disabled = true;
				submitBtn.innerText = "Submitting...";
				// Prepare payload for the API request
				const payload = {
					name: name.value.trim(),
					email: email.value.trim(),
					mobile: `+${countryCode.value} ${mobile.value}`,
					message: message?.value.trim() || ""
				};

				// API request to send form data
				fetch("https://ejnarstudios.com/ej-mailer/api/send-mail", {
					method: "POST",
					headers: {
						"Content-Type": "application/json"
					},
					body: JSON.stringify(payload)
				})
					.then(res => res.json())
					.then(data => {
						if (data.status) {
							// Success: Show success message
							Swal.fire({
								icon: 'success',
								title: 'Success!',
								text: 'Thank you! Your message has been sent.',
								confirmButtonColor: '#28a745' // Bootstrap green or your custom color
							});
							form.reset();
							if (window.$) $('#contactModal').modal('hide'); // Optional jQuery check
						} else {
							// Failure: Show error message
							Swal.fire({
								icon: 'error',
								title: 'Oops!',
								text: data.message || 'An error occurred.',
								confirmButtonColor: '#d33'
							});
						}
					})
					.catch(err => {
						// Network failure: Show error message
						Swal.fire({
							icon: 'error',
							title: 'Submission Failed',
							text: 'Something went wrong. Please try again later.',
							confirmButtonColor: '#d33'
						});
						console.error(err);
					})
					.finally(() => {
						// Reset form after submission attempt
						setTimeout(() => {
							window.location.reload();
						}, 3000);
					});
			});
		}

		// Initialize form submission for multiple forms
		setupContactForm("contactForm", "submitBtn");
		setupContactForm("contactForm2", "submitBtn2");
		setupContactForm("contactForm3", "submitBtn3");
	});



	$(document).ready(function () {
		const isModalClosed = sessionStorage.getItem('isModalClosed')
		if (isModalClosed == null) {
			if (window.$) $('#cookiesModal').modal('show'); // Optional jQuery check
			sessionStorage.setItem('isModalClosed', 'true')
		}
	});


	$(document).ready(function () {
		// Check if there's a hash in the URL
		var activeTab = window.location.hash;

		// If no hash is present, set the first tab as active
		if (!activeTab) {
			activeTab = '#consulting';  // Default to the first tab, change this to your first tab's ID
		}

		// Remove active class from all tabs and tab-content
		$('.nav-tabs li').removeClass('active');
		$('.tab-pane').removeClass('active').removeClass('in'); // Removes active and in classes

		// Set the clicked tab and corresponding content as active
		$('a[href="' + activeTab + '"]').parent().addClass('active');
		$(activeTab).addClass('active').addClass('in'); // Add 'in' class for smooth transition


		setTimeout(() => {
			window.scroll(0, 0)
		}, 500)

		// Listen for clicks on the sidebar to set the active tab
		$('.category-list a').click(function (e) {
			var targetTab = $(this).attr('href'); // Grab the target tab ID

			// Update the URL with the new hash without reloading the page
			window.history.pushState(null, null, targetTab);

			// Activate the tab content based on the clicked link
			$('.tab-pane').removeClass('active');
			$(targetTab).addClass('active').addClass('in');

		});
	});





})(window.jQuery);