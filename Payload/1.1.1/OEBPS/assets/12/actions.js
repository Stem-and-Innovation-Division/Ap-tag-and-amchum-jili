pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཨཔ་སྟག་དང་ཨམ་ཅུངམ་བྱི་ལི།";
pubcoder.page.id = pubcoder.page.id || 3393;
pubcoder.page.title = pubcoder.page.title || "12";
pubcoder.page.number = pubcoder.page.number || 12;
pubcoder.page.alias = pubcoder.page.alias || "";

var ua = navigator.userAgent.toLowerCase();
var touchDownEvent;
var touchUpEvent;
var isMobile;
var aigX = 0, aigY = 0;
var askAudioPermission = false;

/*
 * 
 * Init Action Lists
 *
 * 
 */
var obj3421_onTap_activeActionGroupIndex = -1;
var obj3421_onTap_runningActionsCount = 0;
var obj3421_onTap_loopCount = 0;
var obj3418_onTap_activeActionGroupIndex = -1;
var obj3418_onTap_runningActionsCount = 0;
var obj3418_onTap_loopCount = 0;
var obj3409_onTap_activeActionGroupIndex = -1;
var obj3409_onTap_runningActionsCount = 0;
var obj3409_onTap_loopCount = 0;
var obj3402_onTap_activeActionGroupIndex = -1;
var obj3402_onTap_runningActionsCount = 0;
var obj3402_onTap_loopCount = 0;
var obj3399_onTap_activeActionGroupIndex = -1;
var obj3399_onTap_runningActionsCount = 0;
var obj3399_onTap_loopCount = 0;
/*
 * 
 * Init SCCounter
 *
 * 
 */
 
 $(window).on(PubCoder.Events.PageLoad, function(){
	window.eventObj = {};
	/*
	 * 
	 * Init SCAnimation
	 * 
	 * 
	 */
	
	/*
	 *
	 *   Init Shake
	 *
	 */
	window.addEventListener('shake', function () {
		
	}, false);
	
	/*
	 *
	 *   Init Masked Images
	 *
	 */
	 
 	/*
	 * 
	 * Init SCPhotogallery
	 * 
	 * 
	 */
	
 	/*
	 * 
	 * Init SCQuizMulti
	 * 
	 * 
	 */
	
(function (){
	const objId = "#obj3431";
	const options = {
    quiz: [{"answers":[{"choice":"obj3431_1_1_1","correct":false},{"choice":"obj3431_1_1_2","correct":true},{"choice":"obj3431_1_1_3","correct":false},{"choice":"obj3431_1_1_4","correct":false}],"question":"obj3431_1_1"},{"answers":[{"choice":"obj3431_1_2_1","correct":false},{"choice":"obj3431_1_2_2","correct":false},{"choice":"obj3431_1_2_3","correct":true},{"choice":"obj3431_1_2_4","correct":false}],"question":"obj3431_1_2"},{"answers":[{"choice":"obj3431_1_3_1","correct":false},{"choice":"obj3431_1_3_2","correct":true},{"choice":"obj3431_1_3_3","correct":false},{"choice":"obj3431_1_3_4","correct":false}],"question":"obj3431_1_3"}],
    assessmentID: "quiz3431",
    assessmentCategory: "",
    
    uncompletedMessage: "Missing Answers!",
    perfectMessage: "Perfect!",
    mode: "ask-all",
    layout: "paged",
    numberOfQuestionsToAsk: 3,
    showMissed: true,
    enableReset: true,
    autosave: false,
    correctAnswerAccessibilityLabel: "(Correct Answer)",
    wrongAnswerAccessibilityLabel: "(Wrong Answer)",
    missingAnswerAccessibilityLabel: "(Missing Answer)"
	};
	var controller = new SCQuiz(objId, options);
	pubcoder.controllers.SCQuiz = pubcoder.controllers.SCQuiz || {};
	pubcoder.controllers.SCQuiz[objId] = controller;
	pubcoder.controllers.all[objId] = controller;
})();

 	/*
	 * 
	 * Init SCDrawer
	 * 
	 * 
	 */
	
    
 	/*
	 * 
	 * Init SCWPanZoom
	 * 
	 * 
	 */
	
    
 	/*
	 * 
	 * Init SCWMemoryGame
	 * 
	 * 
	 */
	
	/*
	 * 
	 * Init SCCrosswords
	 * 
	 * 
	 */
	
	/*
	 * 
	 * Init SCFillInTheGaps
	 * 
	 * 
	 */
	
	/*
	 * 
	 * Init SCTrueFalse
	 * 
	 * 
	 */
	
	
	/*
	 *
	 * Init SCMatchWordWithPicture
	 *
	 *
	 */
	
	/*
	 *
	 * Init SCEditableText
	 *
	 *
	 */
	

	if(! navigator.userAgent.match(/PubCoderHelper/i)) {
		/*
		 *
	 	 *   Action Groups
	 	 *
	 	 */
		
obj3421_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3421_onTap_activeActionGroupIndex = -1;
		$("#obj3421").trigger("obj3421_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3421) {
				console.warn("de-queueing event obj3421." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3421").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3421_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3423();
function goToPage_3423() {
	window.obj3421_onTap_runningActionsCount = obj3421_onTap_runningActionsCount + 1;
	$("#anchor92")[0].click();
	window.obj3421_onTap_runningActionsCount = window.obj3421_onTap_runningActionsCount - 1;
if (window.obj3421_onTap_runningActionsCount < 0) {
	window.obj3421_onTap_runningActionsCount = 0;
} else if (window.obj3421_onTap_runningActionsCount == 0) {
	obj3421_onTap_actionGroup1();
}
}






















};
obj3421_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3421_onTap_activeActionGroupIndex = -1;
		$("#obj3421").trigger("obj3421_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3421) {
				console.warn("de-queueing event obj3421." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3421").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3421_onTap_activeActionGroupIndex = 1;
	























};
obj3418_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3418_onTap_activeActionGroupIndex = -1;
		$("#obj3418").trigger("obj3418_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3418) {
				console.warn("de-queueing event obj3418." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3418").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3418_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3420();
function goToPage_3420() {
	window.obj3418_onTap_runningActionsCount = obj3418_onTap_runningActionsCount + 1;
	$("#anchor93")[0].click();
	window.obj3418_onTap_runningActionsCount = window.obj3418_onTap_runningActionsCount - 1;
if (window.obj3418_onTap_runningActionsCount < 0) {
	window.obj3418_onTap_runningActionsCount = 0;
} else if (window.obj3418_onTap_runningActionsCount == 0) {
	obj3418_onTap_actionGroup1();
}
}






















};
obj3418_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3418_onTap_activeActionGroupIndex = -1;
		$("#obj3418").trigger("obj3418_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3418) {
				console.warn("de-queueing event obj3418." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3418").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3418_onTap_activeActionGroupIndex = 1;
	























};
obj3409_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3409_onTap_activeActionGroupIndex = -1;
		$("#obj3409").trigger("obj3409_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3409) {
				console.warn("de-queueing event obj3409." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3409").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3409_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3449
(function(){
	window.obj3409_onTap_runningActionsCount = obj3409_onTap_runningActionsCount + 1;

	var selector = "#obj3449";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj3409_onTap_runningActionsCount = window.obj3409_onTap_runningActionsCount - 1;
if (window.obj3409_onTap_runningActionsCount < 0) {
	window.obj3409_onTap_runningActionsCount = 0;
} else if (window.obj3409_onTap_runningActionsCount == 0) {
	obj3409_onTap_actionGroup1();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj3409_onTap_runningActionsCount = window.obj3409_onTap_runningActionsCount - 1;
if (window.obj3409_onTap_runningActionsCount < 0) {
	window.obj3409_onTap_runningActionsCount = 0;
} else if (window.obj3409_onTap_runningActionsCount == 0) {
	obj3409_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3409_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3409_onTap_activeActionGroupIndex = -1;
		$("#obj3409").trigger("obj3409_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3409) {
				console.warn("de-queueing event obj3409." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3409").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3409_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3449 
playMovie_3412();
function playMovie_3412() {
	window.obj3409_onTap_runningActionsCount = obj3409_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3449")[0];
	var playFromBeginning = true;
	var waitForCompletion = false;
	var doFullscreen = false;
	if (playFromBeginning) myVideo.currentTime = 0;
	myVideo.play();
	try {
		if (doFullscreen) {
			function scheduleFullscreen(msec, tries) {
				if (typeof(tries) === "undefined") {
					tries = 1;
				} else if (tries > 5) return;
				var fn;
				if (myVideo.requestFullscreen) {
					console.warn("requestFullscreen;");
					fn = myVideo.requestFullscreen;
				} else if (myVideo.mozRequestFullScreen) {
					console.warn("mozRequestFullScreen;");
					fn = myVideo.mozRequestFullScreen;
				} else if (myVideo.webkitRequestFullscreen) {
					console.warn("webkitRequestFullscreen;");
					fn = myVideo.webkitRequestFullscreen;
				} else if (myVideo.msRequestFullscreen) {
					console.warn("msRequestFullscreen;");
					fn = myVideo.msRequestFullscreen;
				} else if (myVideo.webkitEnterFullscreen) {
					console.warn("webkitEnterFullscreen");
					fn = myVideo.webkitEnterFullscreen
				} else {
					console.warn("no fullscreen support");
					return;
				}
				if (fn == myVideo.webkitEnterFullscreen) {
					try {
						fn.call(myVideo);
					} catch (error) {
						scheduleFullscreen(1000, tries++);
					}
				} else {
					fn.call(myVideo).catch(function (err) { scheduleFullscreen(1000, tries++); });
				}
			}
			scheduleFullscreen(0);
		}
	} catch (error) {
		// do nothing, just don't go fullscreen
	}
	if (waitForCompletion) {
		var actionEnded = function() {
			this.removeEventListener('pause',arguments.callee,false);
			this.removeEventListener('ended',arguments.callee,false);
		    window.obj3409_onTap_runningActionsCount = window.obj3409_onTap_runningActionsCount - 1;
if (window.obj3409_onTap_runningActionsCount < 0) {
	window.obj3409_onTap_runningActionsCount = 0;
} else if (window.obj3409_onTap_runningActionsCount == 0) {
	obj3409_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3409_onTap_runningActionsCount = window.obj3409_onTap_runningActionsCount - 1;
if (window.obj3409_onTap_runningActionsCount < 0) {
	window.obj3409_onTap_runningActionsCount = 0;
} else if (window.obj3409_onTap_runningActionsCount == 0) {
	obj3409_onTap_actionGroup2();
}
	}
}



















};
obj3409_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3409_onTap_activeActionGroupIndex = -1;
		$("#obj3409").trigger("obj3409_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3409) {
				console.warn("de-queueing event obj3409." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3409").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3409_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3409 
hide_3413();
function hide_3413() {
	var selector = "#obj3409";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3409_onTap_runningActionsCount = obj3409_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3409_onTap_runningActionsCount = window.obj3409_onTap_runningActionsCount - 1;
if (window.obj3409_onTap_runningActionsCount < 0) {
	window.obj3409_onTap_runningActionsCount = 0;
} else if (window.obj3409_onTap_runningActionsCount == 0) {
	obj3409_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3413(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3409_onTap_runningActionsCount = window.obj3409_onTap_runningActionsCount - 1;
if (window.obj3409_onTap_runningActionsCount < 0) {
	window.obj3409_onTap_runningActionsCount = 0;
} else if (window.obj3409_onTap_runningActionsCount == 0) {
	obj3409_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj3409_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3409_onTap_activeActionGroupIndex = -1;
		$("#obj3409").trigger("obj3409_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3409) {
				console.warn("de-queueing event obj3409." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3409").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3409_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj3402
(function(){
	window.obj3409_onTap_runningActionsCount = obj3409_onTap_runningActionsCount + 1;

	var selector = "#obj3402";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj3409_onTap_runningActionsCount = window.obj3409_onTap_runningActionsCount - 1;
if (window.obj3409_onTap_runningActionsCount < 0) {
	window.obj3409_onTap_runningActionsCount = 0;
} else if (window.obj3409_onTap_runningActionsCount == 0) {
	obj3409_onTap_actionGroup4();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj3409_onTap_runningActionsCount = window.obj3409_onTap_runningActionsCount - 1;
if (window.obj3409_onTap_runningActionsCount < 0) {
	window.obj3409_onTap_runningActionsCount = 0;
} else if (window.obj3409_onTap_runningActionsCount == 0) {
	obj3409_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3409_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3409_onTap_activeActionGroupIndex = -1;
		$("#obj3409").trigger("obj3409_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3409) {
				console.warn("de-queueing event obj3409." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3409").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3409_onTap_activeActionGroupIndex = 4;
	























};
obj3402_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3402_onTap_activeActionGroupIndex = -1;
		$("#obj3402").trigger("obj3402_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3402) {
				console.warn("de-queueing event obj3402." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3402").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3402_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3449 
hide_3405();
function hide_3405() {
	var selector = "#obj3449";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3402_onTap_runningActionsCount = obj3402_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3402_onTap_runningActionsCount = window.obj3402_onTap_runningActionsCount - 1;
if (window.obj3402_onTap_runningActionsCount < 0) {
	window.obj3402_onTap_runningActionsCount = 0;
} else if (window.obj3402_onTap_runningActionsCount == 0) {
	obj3402_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3405(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3402_onTap_runningActionsCount = window.obj3402_onTap_runningActionsCount - 1;
if (window.obj3402_onTap_runningActionsCount < 0) {
	window.obj3402_onTap_runningActionsCount = 0;
} else if (window.obj3402_onTap_runningActionsCount == 0) {
	obj3402_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj3402 
hide_3406();
function hide_3406() {
	var selector = "#obj3402";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3402_onTap_runningActionsCount = obj3402_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3402_onTap_runningActionsCount = window.obj3402_onTap_runningActionsCount - 1;
if (window.obj3402_onTap_runningActionsCount < 0) {
	window.obj3402_onTap_runningActionsCount = 0;
} else if (window.obj3402_onTap_runningActionsCount == 0) {
	obj3402_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3406(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3402_onTap_runningActionsCount = window.obj3402_onTap_runningActionsCount - 1;
if (window.obj3402_onTap_runningActionsCount < 0) {
	window.obj3402_onTap_runningActionsCount = 0;
} else if (window.obj3402_onTap_runningActionsCount == 0) {
	obj3402_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj3409
(function(){
	window.obj3402_onTap_runningActionsCount = obj3402_onTap_runningActionsCount + 1;

	var selector = "#obj3409";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj3402_onTap_runningActionsCount = window.obj3402_onTap_runningActionsCount - 1;
if (window.obj3402_onTap_runningActionsCount < 0) {
	window.obj3402_onTap_runningActionsCount = 0;
} else if (window.obj3402_onTap_runningActionsCount == 0) {
	obj3402_onTap_actionGroup1();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj3402_onTap_runningActionsCount = window.obj3402_onTap_runningActionsCount - 1;
if (window.obj3402_onTap_runningActionsCount < 0) {
	window.obj3402_onTap_runningActionsCount = 0;
} else if (window.obj3402_onTap_runningActionsCount == 0) {
	obj3402_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3449 
stopMovie_3404();
function stopMovie_3404() {
	window.obj3402_onTap_runningActionsCount = obj3402_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3449")[0];
	myVideo.pause();
	window.obj3402_onTap_runningActionsCount = window.obj3402_onTap_runningActionsCount - 1;
if (window.obj3402_onTap_runningActionsCount < 0) {
	window.obj3402_onTap_runningActionsCount = 0;
} else if (window.obj3402_onTap_runningActionsCount == 0) {
	obj3402_onTap_actionGroup1();
}
}


















};
obj3402_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3402_onTap_activeActionGroupIndex = -1;
		$("#obj3402").trigger("obj3402_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3402) {
				console.warn("de-queueing event obj3402." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3402").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3402_onTap_activeActionGroupIndex = 1;
	























};
obj3399_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3399_onTap_activeActionGroupIndex = -1;
		$("#obj3399").trigger("obj3399_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3399) {
				console.warn("de-queueing event obj3399." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3399").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3399_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3401();
function goToPage_3401() {
	window.obj3399_onTap_runningActionsCount = obj3399_onTap_runningActionsCount + 1;
	$("#anchor94")[0].click();
	window.obj3399_onTap_runningActionsCount = window.obj3399_onTap_runningActionsCount - 1;
if (window.obj3399_onTap_runningActionsCount < 0) {
	window.obj3399_onTap_runningActionsCount = 0;
} else if (window.obj3399_onTap_runningActionsCount == 0) {
	obj3399_onTap_actionGroup1();
}
}






















};
obj3399_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3399_onTap_activeActionGroupIndex = -1;
		$("#obj3399").trigger("obj3399_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3399) {
				console.warn("de-queueing event obj3399." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3399").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3399_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		











































/*
 *
 *   obj3421: Event Touch Down
 *
 */
$("#obj3421").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3421_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3421_onTap is still running");
	return;
}
var obj3421_onTap_runningActionsCount = 0;
var obj3421_onTap_loopCount = 0;
obj3421_onTap_actionGroup0();
});










/*
 *
 *   obj3418: Event Touch Down
 *
 */
$("#obj3418").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3418_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3418_onTap is still running");
	return;
}
var obj3418_onTap_runningActionsCount = 0;
var obj3418_onTap_loopCount = 0;
obj3418_onTap_actionGroup0();
});










/*
 *
 *   obj3409: Event Touch Down
 *
 */
$("#obj3409").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3409_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3409_onTap is still running");
	return;
}
var obj3409_onTap_runningActionsCount = 0;
var obj3409_onTap_loopCount = 0;
obj3409_onTap_actionGroup0();
});










/*
 *
 *   obj3402: Event Touch Down
 *
 */
$("#obj3402").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3402_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3402_onTap is still running");
	return;
}
var obj3402_onTap_runningActionsCount = 0;
var obj3402_onTap_loopCount = 0;
obj3402_onTap_actionGroup0();
});




















/*
 *
 *   obj3399: Event Touch Down
 *
 */
$("#obj3399").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3399_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3399_onTap is still running");
	return;
}
var obj3399_onTap_runningActionsCount = 0;
var obj3399_onTap_loopCount = 0;
obj3399_onTap_actionGroup0();
});







		
		
		/*
		 *
	 	 *  Page is ready to be played
	 	 *
	 	 */
		XPUB.ready();
	 }
});
$(window).on(pubcoder.events.pagePlay, function() {
	$(window).trigger(pubcoder.events.pageReady);
	if (pubcoder.isInteractionObserverSupported) {
		var ob = new IntersectionObserver(function(entries) {
			$(entries).each(function (index, entry) {
				if (entry.isIntersecting) {
					$(entry.target).trigger(pubcoder.events.appear);
				} else {
					$(entry.target).trigger(pubcoder.events.disappear);
				}
			});
		}, {
			root: null,
			rootMargin: "0px",
			threshold: 0
		});
		$(".SCView").each(function (i, el) {
			ob.observe(el);
		});	
	}
	
$("#obj3424").trigger('SCEventShow');
$("#obj3431").trigger('SCEventShow');
$("#obj3397").trigger('SCEventShow');
$("#obj3421").trigger('SCEventShow');
$("#obj3418").trigger('SCEventShow');
$("#obj3409").trigger('SCEventShow');
$("#obj3415").trigger('SCEventShow');
$("#obj3399").trigger('SCEventShow');
	
});