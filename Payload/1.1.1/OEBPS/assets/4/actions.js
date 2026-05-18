pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཨཔ་སྟག་དང་ཨམ་ཅུངམ་བྱི་ལི།";
pubcoder.page.id = pubcoder.page.id || 3547;
pubcoder.page.title = pubcoder.page.title || "4";
pubcoder.page.number = pubcoder.page.number || 4;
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
var obj3595_onTap_activeActionGroupIndex = -1;
var obj3595_onTap_runningActionsCount = 0;
var obj3595_onTap_loopCount = 0;
var obj3592_onTap_activeActionGroupIndex = -1;
var obj3592_onTap_runningActionsCount = 0;
var obj3592_onTap_loopCount = 0;
var obj3583_onTap_activeActionGroupIndex = -1;
var obj3583_onTap_runningActionsCount = 0;
var obj3583_onTap_loopCount = 0;
var obj3576_onTap_activeActionGroupIndex = -1;
var obj3576_onTap_runningActionsCount = 0;
var obj3576_onTap_loopCount = 0;
var obj3570_onTap_activeActionGroupIndex = -1;
var obj3570_onTap_runningActionsCount = 0;
var obj3570_onTap_loopCount = 0;
var obj3598_onTap_activeActionGroupIndex = -1;
var obj3598_onTap_runningActionsCount = 0;
var obj3598_onTap_loopCount = 0;
var obj3561_onTap_activeActionGroupIndex = -1;
var obj3561_onTap_runningActionsCount = 0;
var obj3561_onTap_loopCount = 0;
var obj3564_onTap_activeActionGroupIndex = -1;
var obj3564_onTap_runningActionsCount = 0;
var obj3564_onTap_loopCount = 0;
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
		
obj3595_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3595_onTap_activeActionGroupIndex = -1;
		$("#obj3595").trigger("obj3595_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3595) {
				console.warn("de-queueing event obj3595." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3595").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3595_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3597();
function goToPage_3597() {
	window.obj3595_onTap_runningActionsCount = obj3595_onTap_runningActionsCount + 1;
	$("#anchor38")[0].click();
	window.obj3595_onTap_runningActionsCount = window.obj3595_onTap_runningActionsCount - 1;
if (window.obj3595_onTap_runningActionsCount < 0) {
	window.obj3595_onTap_runningActionsCount = 0;
} else if (window.obj3595_onTap_runningActionsCount == 0) {
	obj3595_onTap_actionGroup1();
}
}






















};
obj3595_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3595_onTap_activeActionGroupIndex = -1;
		$("#obj3595").trigger("obj3595_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3595) {
				console.warn("de-queueing event obj3595." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3595").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3595_onTap_activeActionGroupIndex = 1;
	























};
obj3592_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3592_onTap_activeActionGroupIndex = -1;
		$("#obj3592").trigger("obj3592_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3592) {
				console.warn("de-queueing event obj3592." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3592").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3592_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3594();
function goToPage_3594() {
	window.obj3592_onTap_runningActionsCount = obj3592_onTap_runningActionsCount + 1;
	$("#anchor39")[0].click();
	window.obj3592_onTap_runningActionsCount = window.obj3592_onTap_runningActionsCount - 1;
if (window.obj3592_onTap_runningActionsCount < 0) {
	window.obj3592_onTap_runningActionsCount = 0;
} else if (window.obj3592_onTap_runningActionsCount == 0) {
	obj3592_onTap_actionGroup1();
}
}






















};
obj3592_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3592_onTap_activeActionGroupIndex = -1;
		$("#obj3592").trigger("obj3592_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3592) {
				console.warn("de-queueing event obj3592." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3592").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3592_onTap_activeActionGroupIndex = 1;
	























};
obj3583_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3583_onTap_activeActionGroupIndex = -1;
		$("#obj3583").trigger("obj3583_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3583) {
				console.warn("de-queueing event obj3583." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3583").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3583_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3606
(function(){
	window.obj3583_onTap_runningActionsCount = obj3583_onTap_runningActionsCount + 1;

	var selector = "#obj3606";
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
					window.obj3583_onTap_runningActionsCount = window.obj3583_onTap_runningActionsCount - 1;
if (window.obj3583_onTap_runningActionsCount < 0) {
	window.obj3583_onTap_runningActionsCount = 0;
} else if (window.obj3583_onTap_runningActionsCount == 0) {
	obj3583_onTap_actionGroup1();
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
				window.obj3583_onTap_runningActionsCount = window.obj3583_onTap_runningActionsCount - 1;
if (window.obj3583_onTap_runningActionsCount < 0) {
	window.obj3583_onTap_runningActionsCount = 0;
} else if (window.obj3583_onTap_runningActionsCount == 0) {
	obj3583_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3583_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3583_onTap_activeActionGroupIndex = -1;
		$("#obj3583").trigger("obj3583_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3583) {
				console.warn("de-queueing event obj3583." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3583").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3583_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3606 
playMovie_3586();
function playMovie_3586() {
	window.obj3583_onTap_runningActionsCount = obj3583_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3606")[0];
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
		    window.obj3583_onTap_runningActionsCount = window.obj3583_onTap_runningActionsCount - 1;
if (window.obj3583_onTap_runningActionsCount < 0) {
	window.obj3583_onTap_runningActionsCount = 0;
} else if (window.obj3583_onTap_runningActionsCount == 0) {
	obj3583_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj3583_onTap_runningActionsCount = window.obj3583_onTap_runningActionsCount - 1;
if (window.obj3583_onTap_runningActionsCount < 0) {
	window.obj3583_onTap_runningActionsCount = 0;
} else if (window.obj3583_onTap_runningActionsCount == 0) {
	obj3583_onTap_actionGroup2();
}
	}
}



















};
obj3583_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3583_onTap_activeActionGroupIndex = -1;
		$("#obj3583").trigger("obj3583_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3583) {
				console.warn("de-queueing event obj3583." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3583").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3583_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj3583 
hide_3587();
function hide_3587() {
	var selector = "#obj3583";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3583_onTap_runningActionsCount = obj3583_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3583_onTap_runningActionsCount = window.obj3583_onTap_runningActionsCount - 1;
if (window.obj3583_onTap_runningActionsCount < 0) {
	window.obj3583_onTap_runningActionsCount = 0;
} else if (window.obj3583_onTap_runningActionsCount == 0) {
	obj3583_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3587(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3583_onTap_runningActionsCount = window.obj3583_onTap_runningActionsCount - 1;
if (window.obj3583_onTap_runningActionsCount < 0) {
	window.obj3583_onTap_runningActionsCount = 0;
} else if (window.obj3583_onTap_runningActionsCount == 0) {
	obj3583_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj3583_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3583_onTap_activeActionGroupIndex = -1;
		$("#obj3583").trigger("obj3583_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3583) {
				console.warn("de-queueing event obj3583." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3583").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3583_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj3576
(function(){
	window.obj3583_onTap_runningActionsCount = obj3583_onTap_runningActionsCount + 1;

	var selector = "#obj3576";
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
					window.obj3583_onTap_runningActionsCount = window.obj3583_onTap_runningActionsCount - 1;
if (window.obj3583_onTap_runningActionsCount < 0) {
	window.obj3583_onTap_runningActionsCount = 0;
} else if (window.obj3583_onTap_runningActionsCount == 0) {
	obj3583_onTap_actionGroup4();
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
				window.obj3583_onTap_runningActionsCount = window.obj3583_onTap_runningActionsCount - 1;
if (window.obj3583_onTap_runningActionsCount < 0) {
	window.obj3583_onTap_runningActionsCount = 0;
} else if (window.obj3583_onTap_runningActionsCount == 0) {
	obj3583_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3583_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3583_onTap_activeActionGroupIndex = -1;
		$("#obj3583").trigger("obj3583_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3583) {
				console.warn("de-queueing event obj3583." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3583").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3583_onTap_activeActionGroupIndex = 4;
	























};
obj3576_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3576_onTap_activeActionGroupIndex = -1;
		$("#obj3576").trigger("obj3576_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3576) {
				console.warn("de-queueing event obj3576." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3576").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3576_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3606 
hide_3579();
function hide_3579() {
	var selector = "#obj3606";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3576_onTap_runningActionsCount = obj3576_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3576_onTap_runningActionsCount = window.obj3576_onTap_runningActionsCount - 1;
if (window.obj3576_onTap_runningActionsCount < 0) {
	window.obj3576_onTap_runningActionsCount = 0;
} else if (window.obj3576_onTap_runningActionsCount == 0) {
	obj3576_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3579(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3576_onTap_runningActionsCount = window.obj3576_onTap_runningActionsCount - 1;
if (window.obj3576_onTap_runningActionsCount < 0) {
	window.obj3576_onTap_runningActionsCount = 0;
} else if (window.obj3576_onTap_runningActionsCount == 0) {
	obj3576_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj3576 
hide_3580();
function hide_3580() {
	var selector = "#obj3576";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3576_onTap_runningActionsCount = obj3576_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3576_onTap_runningActionsCount = window.obj3576_onTap_runningActionsCount - 1;
if (window.obj3576_onTap_runningActionsCount < 0) {
	window.obj3576_onTap_runningActionsCount = 0;
} else if (window.obj3576_onTap_runningActionsCount == 0) {
	obj3576_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3580(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3576_onTap_runningActionsCount = window.obj3576_onTap_runningActionsCount - 1;
if (window.obj3576_onTap_runningActionsCount < 0) {
	window.obj3576_onTap_runningActionsCount = 0;
} else if (window.obj3576_onTap_runningActionsCount == 0) {
	obj3576_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj3583
(function(){
	window.obj3576_onTap_runningActionsCount = obj3576_onTap_runningActionsCount + 1;

	var selector = "#obj3583";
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
					window.obj3576_onTap_runningActionsCount = window.obj3576_onTap_runningActionsCount - 1;
if (window.obj3576_onTap_runningActionsCount < 0) {
	window.obj3576_onTap_runningActionsCount = 0;
} else if (window.obj3576_onTap_runningActionsCount == 0) {
	obj3576_onTap_actionGroup1();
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
				window.obj3576_onTap_runningActionsCount = window.obj3576_onTap_runningActionsCount - 1;
if (window.obj3576_onTap_runningActionsCount < 0) {
	window.obj3576_onTap_runningActionsCount = 0;
} else if (window.obj3576_onTap_runningActionsCount == 0) {
	obj3576_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3606 
stopMovie_3578();
function stopMovie_3578() {
	window.obj3576_onTap_runningActionsCount = obj3576_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3606")[0];
	myVideo.pause();
	window.obj3576_onTap_runningActionsCount = window.obj3576_onTap_runningActionsCount - 1;
if (window.obj3576_onTap_runningActionsCount < 0) {
	window.obj3576_onTap_runningActionsCount = 0;
} else if (window.obj3576_onTap_runningActionsCount == 0) {
	obj3576_onTap_actionGroup1();
}
}


















};
obj3576_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3576_onTap_activeActionGroupIndex = -1;
		$("#obj3576").trigger("obj3576_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3576) {
				console.warn("de-queueing event obj3576." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3576").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3576_onTap_activeActionGroupIndex = 1;
	























};
obj3570_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3570_onTap_activeActionGroupIndex = -1;
		$("#obj3570").trigger("obj3570_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3570) {
				console.warn("de-queueing event obj3570." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3570").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3570_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3559 
hide_3572();
function hide_3572() {
	var selector = "#obj3559";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3570_onTap_runningActionsCount = obj3570_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3570_onTap_runningActionsCount = window.obj3570_onTap_runningActionsCount - 1;
if (window.obj3570_onTap_runningActionsCount < 0) {
	window.obj3570_onTap_runningActionsCount = 0;
} else if (window.obj3570_onTap_runningActionsCount == 0) {
	obj3570_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3572(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3570_onTap_runningActionsCount = window.obj3570_onTap_runningActionsCount - 1;
if (window.obj3570_onTap_runningActionsCount < 0) {
	window.obj3570_onTap_runningActionsCount = 0;
} else if (window.obj3570_onTap_runningActionsCount == 0) {
	obj3570_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj3570 
hide_3573();
function hide_3573() {
	var selector = "#obj3570";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3570_onTap_runningActionsCount = obj3570_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3570_onTap_runningActionsCount = window.obj3570_onTap_runningActionsCount - 1;
if (window.obj3570_onTap_runningActionsCount < 0) {
	window.obj3570_onTap_runningActionsCount = 0;
} else if (window.obj3570_onTap_runningActionsCount == 0) {
	obj3570_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3573(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3570_onTap_runningActionsCount = window.obj3570_onTap_runningActionsCount - 1;
if (window.obj3570_onTap_runningActionsCount < 0) {
	window.obj3570_onTap_runningActionsCount = 0;
} else if (window.obj3570_onTap_runningActionsCount == 0) {
	obj3570_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj3559
(function(){
	window.obj3570_onTap_runningActionsCount = obj3570_onTap_runningActionsCount + 1;

	var selector = "#obj3559";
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
					window.obj3570_onTap_runningActionsCount = window.obj3570_onTap_runningActionsCount - 1;
if (window.obj3570_onTap_runningActionsCount < 0) {
	window.obj3570_onTap_runningActionsCount = 0;
} else if (window.obj3570_onTap_runningActionsCount == 0) {
	obj3570_onTap_actionGroup1();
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
				window.obj3570_onTap_runningActionsCount = window.obj3570_onTap_runningActionsCount - 1;
if (window.obj3570_onTap_runningActionsCount < 0) {
	window.obj3570_onTap_runningActionsCount = 0;
} else if (window.obj3570_onTap_runningActionsCount == 0) {
	obj3570_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3570_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3570_onTap_activeActionGroupIndex = -1;
		$("#obj3570").trigger("obj3570_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3570) {
				console.warn("de-queueing event obj3570." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3570").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3570_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj3564
(function(){
	window.obj3570_onTap_runningActionsCount = obj3570_onTap_runningActionsCount + 1;

	var selector = "#obj3564";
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
					window.obj3570_onTap_runningActionsCount = window.obj3570_onTap_runningActionsCount - 1;
if (window.obj3570_onTap_runningActionsCount < 0) {
	window.obj3570_onTap_runningActionsCount = 0;
} else if (window.obj3570_onTap_runningActionsCount == 0) {
	obj3570_onTap_actionGroup2();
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
				window.obj3570_onTap_runningActionsCount = window.obj3570_onTap_runningActionsCount - 1;
if (window.obj3570_onTap_runningActionsCount < 0) {
	window.obj3570_onTap_runningActionsCount = 0;
} else if (window.obj3570_onTap_runningActionsCount == 0) {
	obj3570_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3570_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3570_onTap_activeActionGroupIndex = -1;
		$("#obj3570").trigger("obj3570_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3570) {
				console.warn("de-queueing event obj3570." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3570").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3570_onTap_activeActionGroupIndex = 2;
	























};
obj3598_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3598_onTap_activeActionGroupIndex = -1;
		$("#obj3598").trigger("obj3598_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3598) {
				console.warn("de-queueing event obj3598." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3598").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3598_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3600();
function goToPage_3600() {
	window.obj3598_onTap_runningActionsCount = obj3598_onTap_runningActionsCount + 1;
	$("#anchor40")[0].click();
	window.obj3598_onTap_runningActionsCount = window.obj3598_onTap_runningActionsCount - 1;
if (window.obj3598_onTap_runningActionsCount < 0) {
	window.obj3598_onTap_runningActionsCount = 0;
} else if (window.obj3598_onTap_runningActionsCount == 0) {
	obj3598_onTap_actionGroup1();
}
}






















};
obj3598_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3598_onTap_activeActionGroupIndex = -1;
		$("#obj3598").trigger("obj3598_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3598) {
				console.warn("de-queueing event obj3598." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3598").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3598_onTap_activeActionGroupIndex = 1;
	























};
obj3561_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3561_onTap_activeActionGroupIndex = -1;
		$("#obj3561").trigger("obj3561_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3561) {
				console.warn("de-queueing event obj3561." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3561").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3561_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3563();
function goToPage_3563() {
	window.obj3561_onTap_runningActionsCount = obj3561_onTap_runningActionsCount + 1;
	$("#anchor41")[0].click();
	window.obj3561_onTap_runningActionsCount = window.obj3561_onTap_runningActionsCount - 1;
if (window.obj3561_onTap_runningActionsCount < 0) {
	window.obj3561_onTap_runningActionsCount = 0;
} else if (window.obj3561_onTap_runningActionsCount == 0) {
	obj3561_onTap_actionGroup1();
}
}






















};
obj3561_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3561_onTap_activeActionGroupIndex = -1;
		$("#obj3561").trigger("obj3561_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3561) {
				console.warn("de-queueing event obj3561." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3561").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3561_onTap_activeActionGroupIndex = 1;
	























};
obj3564_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3564_onTap_activeActionGroupIndex = -1;
		$("#obj3564").trigger("obj3564_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3564) {
				console.warn("de-queueing event obj3564." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3564").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3564_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3559 
hide_3566();
function hide_3566() {
	var selector = "#obj3559";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3564_onTap_runningActionsCount = obj3564_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3564_onTap_runningActionsCount = window.obj3564_onTap_runningActionsCount - 1;
if (window.obj3564_onTap_runningActionsCount < 0) {
	window.obj3564_onTap_runningActionsCount = 0;
} else if (window.obj3564_onTap_runningActionsCount == 0) {
	obj3564_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3566(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3564_onTap_runningActionsCount = window.obj3564_onTap_runningActionsCount - 1;
if (window.obj3564_onTap_runningActionsCount < 0) {
	window.obj3564_onTap_runningActionsCount = 0;
} else if (window.obj3564_onTap_runningActionsCount == 0) {
	obj3564_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj3564_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3564_onTap_activeActionGroupIndex = -1;
		$("#obj3564").trigger("obj3564_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3564) {
				console.warn("de-queueing event obj3564." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3564").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3564_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj3564 
hide_3568();
function hide_3568() {
	var selector = "#obj3564";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj3564_onTap_runningActionsCount = obj3564_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj3564_onTap_runningActionsCount = window.obj3564_onTap_runningActionsCount - 1;
if (window.obj3564_onTap_runningActionsCount < 0) {
	window.obj3564_onTap_runningActionsCount = 0;
} else if (window.obj3564_onTap_runningActionsCount == 0) {
	obj3564_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_3568(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj3564_onTap_runningActionsCount = window.obj3564_onTap_runningActionsCount - 1;
if (window.obj3564_onTap_runningActionsCount < 0) {
	window.obj3564_onTap_runningActionsCount = 0;
} else if (window.obj3564_onTap_runningActionsCount == 0) {
	obj3564_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj3559
(function(){
	window.obj3564_onTap_runningActionsCount = obj3564_onTap_runningActionsCount + 1;

	var selector = "#obj3559";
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
					window.obj3564_onTap_runningActionsCount = window.obj3564_onTap_runningActionsCount - 1;
if (window.obj3564_onTap_runningActionsCount < 0) {
	window.obj3564_onTap_runningActionsCount = 0;
} else if (window.obj3564_onTap_runningActionsCount == 0) {
	obj3564_onTap_actionGroup2();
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
				window.obj3564_onTap_runningActionsCount = window.obj3564_onTap_runningActionsCount - 1;
if (window.obj3564_onTap_runningActionsCount < 0) {
	window.obj3564_onTap_runningActionsCount = 0;
} else if (window.obj3564_onTap_runningActionsCount == 0) {
	obj3564_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3564_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3564_onTap_activeActionGroupIndex = -1;
		$("#obj3564").trigger("obj3564_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3564) {
				console.warn("de-queueing event obj3564." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3564").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3564_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj3570
(function(){
	window.obj3564_onTap_runningActionsCount = obj3564_onTap_runningActionsCount + 1;

	var selector = "#obj3570";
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
					window.obj3564_onTap_runningActionsCount = window.obj3564_onTap_runningActionsCount - 1;
if (window.obj3564_onTap_runningActionsCount < 0) {
	window.obj3564_onTap_runningActionsCount = 0;
} else if (window.obj3564_onTap_runningActionsCount == 0) {
	obj3564_onTap_actionGroup3();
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
				window.obj3564_onTap_runningActionsCount = window.obj3564_onTap_runningActionsCount - 1;
if (window.obj3564_onTap_runningActionsCount < 0) {
	window.obj3564_onTap_runningActionsCount = 0;
} else if (window.obj3564_onTap_runningActionsCount == 0) {
	obj3564_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj3564_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3564_onTap_activeActionGroupIndex = -1;
		$("#obj3564").trigger("obj3564_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3564) {
				console.warn("de-queueing event obj3564." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3564").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3564_onTap_activeActionGroupIndex = 3;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		











































/*
 *
 *   obj3595: Event Touch Down
 *
 */
$("#obj3595").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3595_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3595_onTap is still running");
	return;
}
var obj3595_onTap_runningActionsCount = 0;
var obj3595_onTap_loopCount = 0;
obj3595_onTap_actionGroup0();
});










/*
 *
 *   obj3592: Event Touch Down
 *
 */
$("#obj3592").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3592_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3592_onTap is still running");
	return;
}
var obj3592_onTap_runningActionsCount = 0;
var obj3592_onTap_loopCount = 0;
obj3592_onTap_actionGroup0();
});




















/*
 *
 *   obj3583: Event Touch Down
 *
 */
$("#obj3583").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3583_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3583_onTap is still running");
	return;
}
var obj3583_onTap_runningActionsCount = 0;
var obj3583_onTap_loopCount = 0;
obj3583_onTap_actionGroup0();
});










/*
 *
 *   obj3576: Event Touch Down
 *
 */
$("#obj3576").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3576_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3576_onTap is still running");
	return;
}
var obj3576_onTap_runningActionsCount = 0;
var obj3576_onTap_loopCount = 0;
obj3576_onTap_actionGroup0();
});










/*
 *
 *   obj3570: Event Touch Down
 *
 */
$("#obj3570").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3570_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3570_onTap is still running");
	return;
}
var obj3570_onTap_runningActionsCount = 0;
var obj3570_onTap_loopCount = 0;
obj3570_onTap_actionGroup0();
});










/*
 *
 *   obj3598: Event Touch Down
 *
 */
$("#obj3598").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3598_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3598_onTap is still running");
	return;
}
var obj3598_onTap_runningActionsCount = 0;
var obj3598_onTap_loopCount = 0;
obj3598_onTap_actionGroup0();
});










/*
 *
 *   obj3561: Event Touch Down
 *
 */
$("#obj3561").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3561_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3561_onTap is still running");
	return;
}
var obj3561_onTap_runningActionsCount = 0;
var obj3561_onTap_loopCount = 0;
obj3561_onTap_actionGroup0();
});










/*
 *
 *   obj3564: Event Touch Down
 *
 */
$("#obj3564").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3564_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3564_onTap is still running");
	return;
}
var obj3564_onTap_runningActionsCount = 0;
var obj3564_onTap_loopCount = 0;
obj3564_onTap_actionGroup0();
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
	
$("#obj3603").trigger('SCEventShow');
$("#obj3559").trigger('SCEventShow');
$("#obj3553").trigger('SCEventShow');
$("#obj3595").trigger('SCEventShow');
$("#obj3592").trigger('SCEventShow');
$("#obj3589").trigger('SCEventShow');
$("#obj3583").trigger('SCEventShow');
$("#obj3576").trigger('SCEventShow');
$("#obj3570").trigger('SCEventShow');
$("#obj3598").trigger('SCEventShow');
$("#obj3561").trigger('SCEventShow');
	
});