pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཨཔ་སྟག་དང་ཨམ་ཅུངམ་བྱི་ལི།";
pubcoder.page.id = pubcoder.page.id || 3451;
pubcoder.page.title = pubcoder.page.title || "13";
pubcoder.page.number = pubcoder.page.number || 13;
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
var obj3529_onTap_activeActionGroupIndex = -1;
var obj3529_onTap_runningActionsCount = 0;
var obj3529_onTap_loopCount = 0;
var obj3479_onTap_activeActionGroupIndex = -1;
var obj3479_onTap_runningActionsCount = 0;
var obj3479_onTap_loopCount = 0;
var obj3476_onTap_activeActionGroupIndex = -1;
var obj3476_onTap_runningActionsCount = 0;
var obj3476_onTap_loopCount = 0;
var obj3467_onTap_activeActionGroupIndex = -1;
var obj3467_onTap_runningActionsCount = 0;
var obj3467_onTap_loopCount = 0;
var obj3460_onTap_activeActionGroupIndex = -1;
var obj3460_onTap_runningActionsCount = 0;
var obj3460_onTap_loopCount = 0;
var obj3457_onTap_activeActionGroupIndex = -1;
var obj3457_onTap_runningActionsCount = 0;
var obj3457_onTap_loopCount = 0;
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
	
	
	/*
	 *
	 * Init SCMatchWordWithPicture
	 *
	 *
	 */
	
(function () {
	const objId = "obj3503";
	const config = {
		appdata: {
			pairs: [
    {
        "index": 0,
        "word": "མི༌རྒོད",
        "picture": "../images/1-2.png"
    },
    {
        "index": 1,
        "word": "སྟག།",
        "picture": "../images/2-2.png"
    },
    {
        "index": 2,
        "word": "གླངམོ༌ཆེ།",
        "picture": "../images/3-2.png"
    },
    {
        "index": 3,
        "word": "སྤྱ།",
        "picture": "../images/4-2.png"
    }
]
,
			checksum: "1AB0BF1BDFDA32743695717F7C6E4A31",
			assessmentID: "matchWordWithPicture3503",
			assessmentCategory: ""
		},
		options: {
			title: "",
			randomPairsToDisplay: 0,
			wordsPosition: "bottom",
			revealCorrectMatches: true,
			autosave: true
		}
	};
	var controller = new SCMatchWordWithPicture(objId, config);
	pubcoder.controllers.SCMatchWordWithPicture = pubcoder.controllers.SCMatchWordWithPicture || {};
	pubcoder.controllers.SCMatchWordWithPicture[objId] = controller;
	pubcoder.controllers.all[objId] = controller;
})();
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
		
obj3529_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3529_onTap_activeActionGroupIndex = -1;
		$("#obj3529").trigger("obj3529_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3529) {
				console.warn("de-queueing event obj3529." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3529").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3529_onTap_activeActionGroupIndex = 0;
	















//	action: Run JavaScript
runjs_3531();
function runjs_3531() {
	window.obj3529_onTap_runningActionsCount = obj3529_onTap_runningActionsCount + 1;

	pubcoder.controllers.SCMatchWordWithPicture["obj3503"].reset(); 
	
	setTimeout(function() {
		window.obj3529_onTap_runningActionsCount = window.obj3529_onTap_runningActionsCount - 1;
if (window.obj3529_onTap_runningActionsCount < 0) {
	window.obj3529_onTap_runningActionsCount = 0;
} else if (window.obj3529_onTap_runningActionsCount == 0) {
	obj3529_onTap_actionGroup1();
}
	}, 1);
}








};
obj3529_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3529_onTap_activeActionGroupIndex = -1;
		$("#obj3529").trigger("obj3529_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3529) {
				console.warn("de-queueing event obj3529." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3529").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3529_onTap_activeActionGroupIndex = 1;
	























};
obj3479_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3479_onTap_activeActionGroupIndex = -1;
		$("#obj3479").trigger("obj3479_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3479) {
				console.warn("de-queueing event obj3479." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3479").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3479_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3481();
function goToPage_3481() {
	window.obj3479_onTap_runningActionsCount = obj3479_onTap_runningActionsCount + 1;
	$("#anchor102")[0].click();
	window.obj3479_onTap_runningActionsCount = window.obj3479_onTap_runningActionsCount - 1;
if (window.obj3479_onTap_runningActionsCount < 0) {
	window.obj3479_onTap_runningActionsCount = 0;
} else if (window.obj3479_onTap_runningActionsCount == 0) {
	obj3479_onTap_actionGroup1();
}
}






















};
obj3479_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3479_onTap_activeActionGroupIndex = -1;
		$("#obj3479").trigger("obj3479_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3479) {
				console.warn("de-queueing event obj3479." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3479").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3479_onTap_activeActionGroupIndex = 1;
	























};
obj3476_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3476_onTap_activeActionGroupIndex = -1;
		$("#obj3476").trigger("obj3476_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3476) {
				console.warn("de-queueing event obj3476." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3476").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3476_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3478();
function goToPage_3478() {
	window.obj3476_onTap_runningActionsCount = obj3476_onTap_runningActionsCount + 1;
	$("#anchor103")[0].click();
	window.obj3476_onTap_runningActionsCount = window.obj3476_onTap_runningActionsCount - 1;
if (window.obj3476_onTap_runningActionsCount < 0) {
	window.obj3476_onTap_runningActionsCount = 0;
} else if (window.obj3476_onTap_runningActionsCount == 0) {
	obj3476_onTap_actionGroup1();
}
}






















};
obj3476_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3476_onTap_activeActionGroupIndex = -1;
		$("#obj3476").trigger("obj3476_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3476) {
				console.warn("de-queueing event obj3476." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3476").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3476_onTap_activeActionGroupIndex = 1;
	























};
obj3467_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3467_onTap_activeActionGroupIndex = -1;
		$("#obj3467").trigger("obj3467_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3467) {
				console.warn("de-queueing event obj3467." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3467").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3467_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3517
(function(){
	window.obj3467_onTap_runningActionsCount = obj3467_onTap_runningActionsCount + 1;

	var selector = "#obj3517";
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
					window.obj3467_onTap_runningActionsCount = window.obj3467_onTap_runningActionsCount - 1;
if (window.obj3467_onTap_runningActionsCount < 0) {
	window.obj3467_onTap_runningActionsCount = 0;
} else if (window.obj3467_onTap_runningActionsCount == 0) {
	obj3467_onTap_actionGroup1();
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
				window.obj3467_onTap_runningActionsCount = window.obj3467_onTap_runningActionsCount - 1;
if (window.obj3467_onTap_runningActionsCount < 0) {
	window.obj3467_onTap_runningActionsCount = 0;
} else if (window.obj3467_onTap_runningActionsCount == 0) {
	obj3467_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3467_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3467_onTap_activeActionGroupIndex = -1;
		$("#obj3467").trigger("obj3467_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3467) {
				console.warn("de-queueing event obj3467." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3467").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3467_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3517 
playMovie_3470();
function playMovie_3470() {
	window.obj3467_onTap_runningActionsCount = obj3467_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3517")[0];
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
		    window.obj3467_onTap_runningActionsCount = window.obj3467_onTap_runningActionsCount - 1;
if (window.obj3467_onTap_runningActionsCount < 0) {
	window.obj3467_onTap_runningActionsCount = 0;
} else if (window.obj3467_onTap_runningActionsCount == 0) {
	obj3467_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3467_onTap_runningActionsCount = window.obj3467_onTap_runningActionsCount - 1;
if (window.obj3467_onTap_runningActionsCount < 0) {
	window.obj3467_onTap_runningActionsCount = 0;
} else if (window.obj3467_onTap_runningActionsCount == 0) {
	obj3467_onTap_actionGroup2();
}
	}
}



















};
obj3467_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3467_onTap_activeActionGroupIndex = -1;
		$("#obj3467").trigger("obj3467_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3467) {
				console.warn("de-queueing event obj3467." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3467").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3467_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3467 
hide_3471();
function hide_3471() {
	var selector = "#obj3467";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3467_onTap_runningActionsCount = obj3467_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3467_onTap_runningActionsCount = window.obj3467_onTap_runningActionsCount - 1;
if (window.obj3467_onTap_runningActionsCount < 0) {
	window.obj3467_onTap_runningActionsCount = 0;
} else if (window.obj3467_onTap_runningActionsCount == 0) {
	obj3467_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3471(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3467_onTap_runningActionsCount = window.obj3467_onTap_runningActionsCount - 1;
if (window.obj3467_onTap_runningActionsCount < 0) {
	window.obj3467_onTap_runningActionsCount = 0;
} else if (window.obj3467_onTap_runningActionsCount == 0) {
	obj3467_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj3467_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3467_onTap_activeActionGroupIndex = -1;
		$("#obj3467").trigger("obj3467_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3467) {
				console.warn("de-queueing event obj3467." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3467").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3467_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj3460
(function(){
	window.obj3467_onTap_runningActionsCount = obj3467_onTap_runningActionsCount + 1;

	var selector = "#obj3460";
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
					window.obj3467_onTap_runningActionsCount = window.obj3467_onTap_runningActionsCount - 1;
if (window.obj3467_onTap_runningActionsCount < 0) {
	window.obj3467_onTap_runningActionsCount = 0;
} else if (window.obj3467_onTap_runningActionsCount == 0) {
	obj3467_onTap_actionGroup4();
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
				window.obj3467_onTap_runningActionsCount = window.obj3467_onTap_runningActionsCount - 1;
if (window.obj3467_onTap_runningActionsCount < 0) {
	window.obj3467_onTap_runningActionsCount = 0;
} else if (window.obj3467_onTap_runningActionsCount == 0) {
	obj3467_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3467_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3467_onTap_activeActionGroupIndex = -1;
		$("#obj3467").trigger("obj3467_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3467) {
				console.warn("de-queueing event obj3467." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3467").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3467_onTap_activeActionGroupIndex = 4;
	























};
obj3460_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3460_onTap_activeActionGroupIndex = -1;
		$("#obj3460").trigger("obj3460_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3460) {
				console.warn("de-queueing event obj3460." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3460").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3460_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3517 
hide_3463();
function hide_3463() {
	var selector = "#obj3517";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3460_onTap_runningActionsCount = obj3460_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3460_onTap_runningActionsCount = window.obj3460_onTap_runningActionsCount - 1;
if (window.obj3460_onTap_runningActionsCount < 0) {
	window.obj3460_onTap_runningActionsCount = 0;
} else if (window.obj3460_onTap_runningActionsCount == 0) {
	obj3460_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3463(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3460_onTap_runningActionsCount = window.obj3460_onTap_runningActionsCount - 1;
if (window.obj3460_onTap_runningActionsCount < 0) {
	window.obj3460_onTap_runningActionsCount = 0;
} else if (window.obj3460_onTap_runningActionsCount == 0) {
	obj3460_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj3460 
hide_3464();
function hide_3464() {
	var selector = "#obj3460";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3460_onTap_runningActionsCount = obj3460_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3460_onTap_runningActionsCount = window.obj3460_onTap_runningActionsCount - 1;
if (window.obj3460_onTap_runningActionsCount < 0) {
	window.obj3460_onTap_runningActionsCount = 0;
} else if (window.obj3460_onTap_runningActionsCount == 0) {
	obj3460_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3464(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3460_onTap_runningActionsCount = window.obj3460_onTap_runningActionsCount - 1;
if (window.obj3460_onTap_runningActionsCount < 0) {
	window.obj3460_onTap_runningActionsCount = 0;
} else if (window.obj3460_onTap_runningActionsCount == 0) {
	obj3460_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj3467
(function(){
	window.obj3460_onTap_runningActionsCount = obj3460_onTap_runningActionsCount + 1;

	var selector = "#obj3467";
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
					window.obj3460_onTap_runningActionsCount = window.obj3460_onTap_runningActionsCount - 1;
if (window.obj3460_onTap_runningActionsCount < 0) {
	window.obj3460_onTap_runningActionsCount = 0;
} else if (window.obj3460_onTap_runningActionsCount == 0) {
	obj3460_onTap_actionGroup1();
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
				window.obj3460_onTap_runningActionsCount = window.obj3460_onTap_runningActionsCount - 1;
if (window.obj3460_onTap_runningActionsCount < 0) {
	window.obj3460_onTap_runningActionsCount = 0;
} else if (window.obj3460_onTap_runningActionsCount == 0) {
	obj3460_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3517 
stopMovie_3462();
function stopMovie_3462() {
	window.obj3460_onTap_runningActionsCount = obj3460_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3517")[0];
	myVideo.pause();
	window.obj3460_onTap_runningActionsCount = window.obj3460_onTap_runningActionsCount - 1;
if (window.obj3460_onTap_runningActionsCount < 0) {
	window.obj3460_onTap_runningActionsCount = 0;
} else if (window.obj3460_onTap_runningActionsCount == 0) {
	obj3460_onTap_actionGroup1();
}
}


















};
obj3460_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3460_onTap_activeActionGroupIndex = -1;
		$("#obj3460").trigger("obj3460_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3460) {
				console.warn("de-queueing event obj3460." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3460").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3460_onTap_activeActionGroupIndex = 1;
	























};
obj3457_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3457_onTap_activeActionGroupIndex = -1;
		$("#obj3457").trigger("obj3457_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3457) {
				console.warn("de-queueing event obj3457." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3457").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3457_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3459();
function goToPage_3459() {
	window.obj3457_onTap_runningActionsCount = obj3457_onTap_runningActionsCount + 1;
	$("#anchor104")[0].click();
	window.obj3457_onTap_runningActionsCount = window.obj3457_onTap_runningActionsCount - 1;
if (window.obj3457_onTap_runningActionsCount < 0) {
	window.obj3457_onTap_runningActionsCount = 0;
} else if (window.obj3457_onTap_runningActionsCount == 0) {
	obj3457_onTap_actionGroup1();
}
}






















};
obj3457_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3457_onTap_activeActionGroupIndex = -1;
		$("#obj3457").trigger("obj3457_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3457) {
				console.warn("de-queueing event obj3457." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3457").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3457_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

































/*
 *
 *   obj3529: Event Touch Down
 *
 */
$("#obj3529").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3529_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3529_onTap is still running");
	return;
}
var obj3529_onTap_runningActionsCount = 0;
var obj3529_onTap_loopCount = 0;
obj3529_onTap_actionGroup0();
});




















/*
 *
 *   obj3479: Event Touch Down
 *
 */
$("#obj3479").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3479_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3479_onTap is still running");
	return;
}
var obj3479_onTap_runningActionsCount = 0;
var obj3479_onTap_loopCount = 0;
obj3479_onTap_actionGroup0();
});










/*
 *
 *   obj3476: Event Touch Down
 *
 */
$("#obj3476").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3476_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3476_onTap is still running");
	return;
}
var obj3476_onTap_runningActionsCount = 0;
var obj3476_onTap_loopCount = 0;
obj3476_onTap_actionGroup0();
});










/*
 *
 *   obj3467: Event Touch Down
 *
 */
$("#obj3467").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3467_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3467_onTap is still running");
	return;
}
var obj3467_onTap_runningActionsCount = 0;
var obj3467_onTap_loopCount = 0;
obj3467_onTap_actionGroup0();
});










/*
 *
 *   obj3460: Event Touch Down
 *
 */
$("#obj3460").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3460_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3460_onTap is still running");
	return;
}
var obj3460_onTap_runningActionsCount = 0;
var obj3460_onTap_loopCount = 0;
obj3460_onTap_actionGroup0();
});




















/*
 *
 *   obj3457: Event Touch Down
 *
 */
$("#obj3457").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3457_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3457_onTap is still running");
	return;
}
var obj3457_onTap_runningActionsCount = 0;
var obj3457_onTap_loopCount = 0;
obj3457_onTap_actionGroup0();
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
	
$("#obj3482").trigger('SCEventShow');
$("#obj3503").trigger('SCEventShow');
$("#obj3529").trigger('SCEventShow');
$("#obj3455").trigger('SCEventShow');
$("#obj3479").trigger('SCEventShow');
$("#obj3476").trigger('SCEventShow');
$("#obj3467").trigger('SCEventShow');
$("#obj3473").trigger('SCEventShow');
$("#obj3457").trigger('SCEventShow');
	
});