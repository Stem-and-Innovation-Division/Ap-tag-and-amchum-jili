pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཨཔ་སྟག་དང་ཨམ་ཅུངམ་བྱི་ལི།";
pubcoder.page.id = pubcoder.page.id || 3337;
pubcoder.page.title = pubcoder.page.title || "11";
pubcoder.page.number = pubcoder.page.number || 11;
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
var obj3365_onTap_activeActionGroupIndex = -1;
var obj3365_onTap_runningActionsCount = 0;
var obj3365_onTap_loopCount = 0;
var obj3362_onTap_activeActionGroupIndex = -1;
var obj3362_onTap_runningActionsCount = 0;
var obj3362_onTap_loopCount = 0;
var obj3353_onTap_activeActionGroupIndex = -1;
var obj3353_onTap_runningActionsCount = 0;
var obj3353_onTap_loopCount = 0;
var obj3346_onTap_activeActionGroupIndex = -1;
var obj3346_onTap_runningActionsCount = 0;
var obj3346_onTap_loopCount = 0;
var obj3343_onTap_activeActionGroupIndex = -1;
var obj3343_onTap_runningActionsCount = 0;
var obj3343_onTap_loopCount = 0;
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
	
(function (){
	const objId = "obj3390";
	const config = {
		appdata: {
			statements: [
    {
        "index": "0",
        "text": "༡༽ཨཔ་སྟག་དང་ཨམ་ཅུངམ་བྱི་ལི་ཤ་བཟའ་ནི་སྐོར་ལས་འཆམ་ནུག། ",
        "isTrue": true
    }
]
,
			checksum: "BDF2CD1BFA09F145144D83A231F5C629",
			assessmentID: "truefalse3390",
			assessmentCategory: ""
		},
		options: {
			randomStatementsToDisplay: 0,
			labelTrue: "True",
			labelFalse: "False",
			revealCorrectAnswers: true,
			correctAnswerAccessibilityLabel : "(Correct Answer)",
			wrongAnswerAccessibilityLabel: "(Wrong Answer)",
			missingAnswerAccessibilityLabel : "(Missing Answer)"
		}
	};
	
	var controller = new SCTrueFalse(objId, config);
	pubcoder.controllers.SCTrueFalse = pubcoder.controllers.SCTrueFalse || {};
	pubcoder.controllers.SCTrueFalse[objId] = controller;
	pubcoder.controllers.all[objId] = controller;
})();
	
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
		
obj3365_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3365_onTap_activeActionGroupIndex = -1;
		$("#obj3365").trigger("obj3365_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3365) {
				console.warn("de-queueing event obj3365." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3365").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3365_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3367();
function goToPage_3367() {
	window.obj3365_onTap_runningActionsCount = obj3365_onTap_runningActionsCount + 1;
	$("#anchor86")[0].click();
	window.obj3365_onTap_runningActionsCount = window.obj3365_onTap_runningActionsCount - 1;
if (window.obj3365_onTap_runningActionsCount < 0) {
	window.obj3365_onTap_runningActionsCount = 0;
} else if (window.obj3365_onTap_runningActionsCount == 0) {
	obj3365_onTap_actionGroup1();
}
}






















};
obj3365_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3365_onTap_activeActionGroupIndex = -1;
		$("#obj3365").trigger("obj3365_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3365) {
				console.warn("de-queueing event obj3365." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3365").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3365_onTap_activeActionGroupIndex = 1;
	























};
obj3362_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3362_onTap_activeActionGroupIndex = -1;
		$("#obj3362").trigger("obj3362_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3362) {
				console.warn("de-queueing event obj3362." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3362").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3362_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3364();
function goToPage_3364() {
	window.obj3362_onTap_runningActionsCount = obj3362_onTap_runningActionsCount + 1;
	$("#anchor87")[0].click();
	window.obj3362_onTap_runningActionsCount = window.obj3362_onTap_runningActionsCount - 1;
if (window.obj3362_onTap_runningActionsCount < 0) {
	window.obj3362_onTap_runningActionsCount = 0;
} else if (window.obj3362_onTap_runningActionsCount == 0) {
	obj3362_onTap_actionGroup1();
}
}






















};
obj3362_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3362_onTap_activeActionGroupIndex = -1;
		$("#obj3362").trigger("obj3362_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3362) {
				console.warn("de-queueing event obj3362." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3362").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3362_onTap_activeActionGroupIndex = 1;
	























};
obj3353_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3353_onTap_activeActionGroupIndex = -1;
		$("#obj3353").trigger("obj3353_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3353) {
				console.warn("de-queueing event obj3353." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3353").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3353_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3376
(function(){
	window.obj3353_onTap_runningActionsCount = obj3353_onTap_runningActionsCount + 1;

	var selector = "#obj3376";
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
					window.obj3353_onTap_runningActionsCount = window.obj3353_onTap_runningActionsCount - 1;
if (window.obj3353_onTap_runningActionsCount < 0) {
	window.obj3353_onTap_runningActionsCount = 0;
} else if (window.obj3353_onTap_runningActionsCount == 0) {
	obj3353_onTap_actionGroup1();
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
				window.obj3353_onTap_runningActionsCount = window.obj3353_onTap_runningActionsCount - 1;
if (window.obj3353_onTap_runningActionsCount < 0) {
	window.obj3353_onTap_runningActionsCount = 0;
} else if (window.obj3353_onTap_runningActionsCount == 0) {
	obj3353_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3353_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3353_onTap_activeActionGroupIndex = -1;
		$("#obj3353").trigger("obj3353_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3353) {
				console.warn("de-queueing event obj3353." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3353").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3353_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3376 
playMovie_3356();
function playMovie_3356() {
	window.obj3353_onTap_runningActionsCount = obj3353_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3376")[0];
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
		    window.obj3353_onTap_runningActionsCount = window.obj3353_onTap_runningActionsCount - 1;
if (window.obj3353_onTap_runningActionsCount < 0) {
	window.obj3353_onTap_runningActionsCount = 0;
} else if (window.obj3353_onTap_runningActionsCount == 0) {
	obj3353_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3353_onTap_runningActionsCount = window.obj3353_onTap_runningActionsCount - 1;
if (window.obj3353_onTap_runningActionsCount < 0) {
	window.obj3353_onTap_runningActionsCount = 0;
} else if (window.obj3353_onTap_runningActionsCount == 0) {
	obj3353_onTap_actionGroup2();
}
	}
}



















};
obj3353_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3353_onTap_activeActionGroupIndex = -1;
		$("#obj3353").trigger("obj3353_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3353) {
				console.warn("de-queueing event obj3353." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3353").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3353_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3353 
hide_3357();
function hide_3357() {
	var selector = "#obj3353";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3353_onTap_runningActionsCount = obj3353_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3353_onTap_runningActionsCount = window.obj3353_onTap_runningActionsCount - 1;
if (window.obj3353_onTap_runningActionsCount < 0) {
	window.obj3353_onTap_runningActionsCount = 0;
} else if (window.obj3353_onTap_runningActionsCount == 0) {
	obj3353_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3357(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3353_onTap_runningActionsCount = window.obj3353_onTap_runningActionsCount - 1;
if (window.obj3353_onTap_runningActionsCount < 0) {
	window.obj3353_onTap_runningActionsCount = 0;
} else if (window.obj3353_onTap_runningActionsCount == 0) {
	obj3353_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj3353_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3353_onTap_activeActionGroupIndex = -1;
		$("#obj3353").trigger("obj3353_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3353) {
				console.warn("de-queueing event obj3353." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3353").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3353_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj3346
(function(){
	window.obj3353_onTap_runningActionsCount = obj3353_onTap_runningActionsCount + 1;

	var selector = "#obj3346";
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
					window.obj3353_onTap_runningActionsCount = window.obj3353_onTap_runningActionsCount - 1;
if (window.obj3353_onTap_runningActionsCount < 0) {
	window.obj3353_onTap_runningActionsCount = 0;
} else if (window.obj3353_onTap_runningActionsCount == 0) {
	obj3353_onTap_actionGroup4();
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
				window.obj3353_onTap_runningActionsCount = window.obj3353_onTap_runningActionsCount - 1;
if (window.obj3353_onTap_runningActionsCount < 0) {
	window.obj3353_onTap_runningActionsCount = 0;
} else if (window.obj3353_onTap_runningActionsCount == 0) {
	obj3353_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3353_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3353_onTap_activeActionGroupIndex = -1;
		$("#obj3353").trigger("obj3353_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3353) {
				console.warn("de-queueing event obj3353." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3353").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3353_onTap_activeActionGroupIndex = 4;
	























};
obj3346_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3346_onTap_activeActionGroupIndex = -1;
		$("#obj3346").trigger("obj3346_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3346) {
				console.warn("de-queueing event obj3346." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3346").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3346_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3376 
hide_3349();
function hide_3349() {
	var selector = "#obj3376";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3346_onTap_runningActionsCount = obj3346_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3346_onTap_runningActionsCount = window.obj3346_onTap_runningActionsCount - 1;
if (window.obj3346_onTap_runningActionsCount < 0) {
	window.obj3346_onTap_runningActionsCount = 0;
} else if (window.obj3346_onTap_runningActionsCount == 0) {
	obj3346_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3349(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3346_onTap_runningActionsCount = window.obj3346_onTap_runningActionsCount - 1;
if (window.obj3346_onTap_runningActionsCount < 0) {
	window.obj3346_onTap_runningActionsCount = 0;
} else if (window.obj3346_onTap_runningActionsCount == 0) {
	obj3346_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj3346 
hide_3350();
function hide_3350() {
	var selector = "#obj3346";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3346_onTap_runningActionsCount = obj3346_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3346_onTap_runningActionsCount = window.obj3346_onTap_runningActionsCount - 1;
if (window.obj3346_onTap_runningActionsCount < 0) {
	window.obj3346_onTap_runningActionsCount = 0;
} else if (window.obj3346_onTap_runningActionsCount == 0) {
	obj3346_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3350(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3346_onTap_runningActionsCount = window.obj3346_onTap_runningActionsCount - 1;
if (window.obj3346_onTap_runningActionsCount < 0) {
	window.obj3346_onTap_runningActionsCount = 0;
} else if (window.obj3346_onTap_runningActionsCount == 0) {
	obj3346_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj3353
(function(){
	window.obj3346_onTap_runningActionsCount = obj3346_onTap_runningActionsCount + 1;

	var selector = "#obj3353";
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
					window.obj3346_onTap_runningActionsCount = window.obj3346_onTap_runningActionsCount - 1;
if (window.obj3346_onTap_runningActionsCount < 0) {
	window.obj3346_onTap_runningActionsCount = 0;
} else if (window.obj3346_onTap_runningActionsCount == 0) {
	obj3346_onTap_actionGroup1();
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
				window.obj3346_onTap_runningActionsCount = window.obj3346_onTap_runningActionsCount - 1;
if (window.obj3346_onTap_runningActionsCount < 0) {
	window.obj3346_onTap_runningActionsCount = 0;
} else if (window.obj3346_onTap_runningActionsCount == 0) {
	obj3346_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3376 
stopMovie_3348();
function stopMovie_3348() {
	window.obj3346_onTap_runningActionsCount = obj3346_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3376")[0];
	myVideo.pause();
	window.obj3346_onTap_runningActionsCount = window.obj3346_onTap_runningActionsCount - 1;
if (window.obj3346_onTap_runningActionsCount < 0) {
	window.obj3346_onTap_runningActionsCount = 0;
} else if (window.obj3346_onTap_runningActionsCount == 0) {
	obj3346_onTap_actionGroup1();
}
}


















};
obj3346_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3346_onTap_activeActionGroupIndex = -1;
		$("#obj3346").trigger("obj3346_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3346) {
				console.warn("de-queueing event obj3346." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3346").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3346_onTap_activeActionGroupIndex = 1;
	























};
obj3343_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3343_onTap_activeActionGroupIndex = -1;
		$("#obj3343").trigger("obj3343_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3343) {
				console.warn("de-queueing event obj3343." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3343").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3343_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3345();
function goToPage_3345() {
	window.obj3343_onTap_runningActionsCount = obj3343_onTap_runningActionsCount + 1;
	$("#anchor88")[0].click();
	window.obj3343_onTap_runningActionsCount = window.obj3343_onTap_runningActionsCount - 1;
if (window.obj3343_onTap_runningActionsCount < 0) {
	window.obj3343_onTap_runningActionsCount = 0;
} else if (window.obj3343_onTap_runningActionsCount == 0) {
	obj3343_onTap_actionGroup1();
}
}






















};
obj3343_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3343_onTap_activeActionGroupIndex = -1;
		$("#obj3343").trigger("obj3343_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3343) {
				console.warn("de-queueing event obj3343." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3343").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3343_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		











































/*
 *
 *   obj3365: Event Touch Down
 *
 */
$("#obj3365").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3365_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3365_onTap is still running");
	return;
}
var obj3365_onTap_runningActionsCount = 0;
var obj3365_onTap_loopCount = 0;
obj3365_onTap_actionGroup0();
});










/*
 *
 *   obj3362: Event Touch Down
 *
 */
$("#obj3362").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3362_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3362_onTap is still running");
	return;
}
var obj3362_onTap_runningActionsCount = 0;
var obj3362_onTap_loopCount = 0;
obj3362_onTap_actionGroup0();
});










/*
 *
 *   obj3353: Event Touch Down
 *
 */
$("#obj3353").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3353_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3353_onTap is still running");
	return;
}
var obj3353_onTap_runningActionsCount = 0;
var obj3353_onTap_loopCount = 0;
obj3353_onTap_actionGroup0();
});










/*
 *
 *   obj3346: Event Touch Down
 *
 */
$("#obj3346").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3346_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3346_onTap is still running");
	return;
}
var obj3346_onTap_runningActionsCount = 0;
var obj3346_onTap_loopCount = 0;
obj3346_onTap_actionGroup0();
});




















/*
 *
 *   obj3343: Event Touch Down
 *
 */
$("#obj3343").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3343_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3343_onTap is still running");
	return;
}
var obj3343_onTap_runningActionsCount = 0;
var obj3343_onTap_loopCount = 0;
obj3343_onTap_actionGroup0();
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
	
$("#obj3368").trigger('SCEventShow');
$("#obj3390").trigger('SCEventShow');
$("#obj3341").trigger('SCEventShow');
$("#obj3365").trigger('SCEventShow');
$("#obj3362").trigger('SCEventShow');
$("#obj3353").trigger('SCEventShow');
$("#obj3359").trigger('SCEventShow');
$("#obj3343").trigger('SCEventShow');
	
});