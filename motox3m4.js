!function(t) {
    function e(s) {
        if (i[s]) return i[s].exports;
        var n = i[s] = {
            i: s,
            l: !1,
            exports: {}
        };
        return t[s].call(n.exports, n, n.exports, e), n.l = !0, n.exports;
    }
    var i = {};
    i[59] = {
        i: 59,
        l: true,
        exports: p2
    };
    i[60] = {
        i: 60,
        l: true,
        exports: PIXI
    };
    i[61] = {
        i: 61,
        l: true,
        exports: Phaser
    };
    e.m = t, e.c = i, e.d = function(t, i, s) {
        e.o(t, i) || Object.defineProperty(t, i, {
            configurable: !1,
            enumerable: !0,
            get: s
        });
    }, e.n = function(t) {
        var i = t && t.__esModule ? function e() {
            return t.default;
        } : function e() {
            return t;
        };
        return e.d(i, "a", i), i;
    }, e.o = function(t, e) {
        return Object.prototype.hasOwnProperty.call(t, e);
    }, e.p = "", e(e.s = 57);
}([ function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = i(6);
    e.MyRand = s.MyRand, e.UiStrUtil = s.UiStrUtil;
    var n = i(41);
    e.Drawing = n.Drawing;
    var o = i(18);
    e.NapeUtil = o.NapeUtil;
    var a = i(67);
    e.GameCore = a.GameCore;
    var r = i(68);
    e.GameObject = r.GameObject;
    var h = i(69);
    e.IDisposed = h.IDisposed;
    var l = i(70);
    e.IUpdated = l.IUpdated;
    var c = i(71);
    e.ISafed = c.ISafed;
    var u = i(72);
    e.IRestarted = u.IRestarted;
    var d = i(73);
    e.IActivatable = d.IActivatable;
    var p = i(42);
    e.GamePhysics = p.GamePhysics;
    var f = i(43);
    e.NapePhysics = f.NapePhysics;
    var y = i(74);
    e.GameView = y.GameView;
    var g = i(44);
    e.RaceCamera = g.RaceCamera;
    var m = i(32);
    e.CameraPathes = m.CameraPathes;
    var v = i(75);
    e.CarParams = v.CarParams;
    var b = i(76);
    e.CarUpgrades = b.CarUpgrades;
    var x = i(77);
    e.RaceCars = x.RaceCars;
    var _ = i(78);
    e.WeaponParams = _.WeaponParams;
    var w = i(79);
    e.Inventory = w.Inventory;
    var P = i(80);
    e.LeagueVO = P.LeagueVO;
    var C = i(81);
    e.MapVO = C.MapVO;
    var T = i(82);
    e.RaceData = T.RaceData;
    var S = i(83);
    e.BgElVo = S.BgElVo;
    var A = i(84);
    e.ShopCarVO = A.ShopCarVO;
    var E = i(45);
    e.CarsData = E.CarsData;
    var I = i(34);
    e.GameData = I.GameData;
    var M = i(33);
    e.RacesData = M.RacesData;
    var O = i(85);
    e.ShopData = O.ShopData;
    var R = i(86);
    e.CarBuilder = R.CarBuilder;
    var B = i(88);
    e.RaceBuilder = B.RaceBuilder;
    var L = i(91);
    e.FrameGraphic = L.FrameGraphic;
    var D = i(49);
    e.GroundPartClip = D.GroundPartClip;
    var k = i(47);
    e.SmokePartClip = k.SmokePartClip;
    var F = i(92);
    e.TrailPart = F.TrailPart;
    var G = i(93);
    e.WheelGraphic = G.WheelGraphic;
    var U = i(94);
    e.BgEl = U.BgEl;
    var N = i(95);
    e.LandscapeShape = N.LandscapeShape;
    var j = i(50);
    e.CarObject = j.CarObject;
    var W = i(96);
    e.BikeObject = W.BikeObject;
    var X = i(97);
    e.CorpseObject = X.CorpseObject;
    var H = i(98);
    e.DriverObject = H.DriverObject;
    var V = i(99);
    e.FrameObject = V.FrameObject;
    var Y = i(100);
    e.PartObject = Y.PartObject;
    var q = i(101);
    e.WheelObject = q.WheelObject;
    var z = i(102);
    e.BgObject = z.BgObject;
    var K = i(103);
    e.DecorActObject = K.DecorActObject;
    var J = i(104);
    e.DecorMultiObject = J.DecorMultiObject;
    var Z = i(51);
    e.DecorObject = Z.DecorObject;
    var Q = i(105);
    e.VectorDecor = Q.VectorDecor;
    var $ = i(38);
    e.CarExplodeObject = $.CarExplodeObject;
    var tt = i(106);
    e.GlassExplodeObject = tt.GlassExplodeObject;
    var et = i(37);
    e.TrailParticlesSystem = et.TrailParticlesSystem;
    var it = i(46);
    e.TrailPartObject = it.TrailPartObject;
    var st = i(107);
    e.GlassBlock = st.GlassBlock;
    var nt = i(52);
    e.GlassBlockPart = nt.GlassBlockPart;
    var ot = i(108);
    e.GroundObject = ot.GroundObject;
    var at = i(109);
    e.PlankObject = at.PlankObject;
    var rt = i(110);
    e.ShaperObject = rt.ShaperObject;
    var ht = i(111);
    e.WaterObject = ht.WaterObject;
    var lt = i(113);
    e.BoostObject = lt.BoostObject;
    var ct = i(54);
    e.DynamicBodyObject = ct.DynamicBodyObject;
    var ut = i(114);
    e.FinishObject = ut.FinishObject;
    var dt = i(115);
    e.MotorObject = dt.MotorObject;
    var pt = i(116);
    e.MoverPatherObject = pt.MoverPatherObject;
    var ft = i(117);
    e.PivotObject = ft.PivotObject;
    var yt = i(118);
    e.RemovedBodyObjects = yt.RemovedBodyObjects;
    var gt = i(119);
    e.SafePointObject = gt.SafePointObject;
    var mt = i(120);
    e.SpikesObject = mt.SpikesObject;
    var vt = i(121);
    e.TntObject = vt.TntObject;
    var bt = i(122);
    e.ToggleObject = bt.ToggleObject;
    var xt = i(123);
    e.CameraZone = xt.CameraZone;
    var _t = i(124);
    e.WaypointObject = _t.WaypointObject;
    var wt = i(1);
    e.ObjectTypes = wt.ObjectTypes;
    var Pt = i(11);
    e.CbTypes = Pt.CbTypes;
    var Ct = i(7);
    e.Filters = Ct.Filters;
    var Tt = i(9);
    e.Materials = Tt.Materials;
    var St = i(125);
    e.MaxPhysics = St.MaxPhysics;
    var At = i(126);
    e.BodyEffector = At.BodyEffector;
    var Et = i(127);
    e.BoostEffector = Et.BoostEffector;
    var It = i(128);
    e.PlayerController = It.PlayerController;
    var Mt = i(55);
    e.CarController = Mt.CarController;
    var Ot = i(5);
    e.GraphicUtil = Ot.GraphicUtil;
    var Rt = i(53);
    e.PhysicUtil = Rt.PhysicUtil;
    var Bt = i(3);
    e.MaxGameView = Bt.MaxGameView;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {}
        return t.BG = 0, t.LANDSCAPE = 1, t.LANDSCAPE_SHAPE = 9, t.CAR = 2, t.BULLET = 3, 
        t.FRONT = 4, t.OBJECT = 5, t.EFFECT = 6, t.CAR_PART = 7, t.LANDSCAPE_BACK = 8, 
        t;
    }();
    e.ObjectTypes = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = i(30);
    e.Images = s.default;
    var n = i(20);
    e.Constants = n.default;
    var o = i(21);
    e.Atlases = o.default;
    var a = i(25);
    e.Sounds = a.default;
    var r = i(26);
    e.JSONData = r.default;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(0), o = i(12), a = i(1), r = Phaser.Group, h = i(10), l = i(6), c = i(35), u = i(4), d = function() {
        function t() {}
        return t;
    }();
    e.default = d;
    var p = function() {
        function t(t, e, i) {
            this.target = i, this.method = e, this.key = t;
        }
        return t;
    }();
    e.RenderVO = p;
    var f = function() {
        function t() {}
        return t.BG = [ [ "Bg0_0", "Bg1_0", "Bg2_0" ], [ "Bg0_1", null, null ], [ "Bg0_2", null, "Bg2_2" ] ], 
        t.ROAD_LINE = [ [ "line", "RoadLine0_1", "RoadLine1_4", "RoadLine0_3", "RoadLine0_4", "Plank0", "RoadLine0_0", "RoadLine0_7", "RoadLine0_8", "line_ivy", "UnLine0", "UnLine1", "LineChain", "CandyGround", "RoadLine0_Bg" ], [ "line", "RoadLine0_1", "RoadLine1_4", "RoadLine0_3", "RoadLine0_4", "Plank0", "RoadLine0_0", "RoadLine0_7", "RoadLine0_8", "line_ivy", "UnLine0", "UnLine1", "LineChain", "CandyGround", "RoadLine0_Bg" ], [ "line", "RoadLine0_1", "RoadLine1_4", "RoadLine0_3", "RoadLine0_4", "Plank0", "RoadLine0_0", "RoadLine0_7", "RoadLine0_8", "line_ivy", "UnLine0", "UnLine1", "LineChain", "CandyGround", "line" ] ], 
        t.PILLAR_LINE = [ [ "RoadPillar0_0", "RoadPillar0_1", "RoadPillar0_2" ], [ "RoadPillar0_0", "RoadPillar0_1", "RoadPillar0_2" ], [ "RoadPillar0_0", "RoadPillar0_1", "RoadPillar0_2" ] ], 
        t.ROAD_TILE = [ "RoadTile0", "RoadTile0", "RoadTile0" ], t.ROAD_SHAPE = [ [ "RoadTile0_1", "RoadTile1_1", "RoadTile0", "UnTile0", "UnTile1", "UnTile2", "RoadTile0_Bg" ], [ "RoadTile0_1", "RoadTile1_1", "RoadTile0", "UnTile0", "UnTile1", "UnTile2", "RoadTile0_Bg" ], [ "RoadTile0_1", "RoadTile1_1", "RoadTile0", "UnTile0", "UnTile1", "UnTile2", "RoadTile0_Bg" ] ], 
        t.DECORS = [ [ "Dec1", "Dec2", "Dec3", "Dec4", "Dec5", "Dec6", "Dec7", "Dec8", "Dec9", "Dec10", "Dec11", "Dec12", "Dec13", "Dec14", "Dec15", "Dec16", "Dec17", "Dec18", "Dec19", "Dec29", "Sign1", "Sign2", "Sign15", "Sign21", "SignPillar", "PillarTop0_0", "PillarTop0_1", "PillarTop0_2", "PillarBot0_0", "PillarBot0_1", "PillarBot0_2", "GlassCrashed0_0", "GlassCrashed0_1", "GlassCrashed0_2", "GlassCrashed0_3", "GlassCrashed0_4", "GlassCrashed0_5", "boost_anim", "RocketAnim", "Pivot0", "particle_boost", "GeyserBase", "geyser_anim", "PlankCandy0", "PlankCandy1" ], [ "Dec1", "Dec2", "Dec3", "Dec4", "Dec5", "Dec6", "Dec7", "Dec8", "Dec9", "Dec10", "Dec11", "Dec12", "Dec13", "Dec14", "Dec15", "Dec16", "Dec17", "Dec18", "Dec19", "Dec29", "Sign1", "Sign2", "Sign15", "Sign21", "SignPillar", "PillarTop0_0", "PillarTop0_1", "PillarTop0_2", "PillarBot0_0", "PillarBot0_1", "PillarBot0_2", "GlassCrashed0_0", "GlassCrashed0_1", "GlassCrashed0_2", "GlassCrashed0_3", "GlassCrashed0_4", "GlassCrashed0_5", "boost_anim", "RocketAnim", "Pivot0", "particle_boost", "GeyserBase", "geyser_anim", "PlankCandy0", "PlankCandy1" ], [ "Dec13", "Dec14", "Dec15", "Dec16", "Dec29", "Sign1", "Sign2", "Sign15", "Sign21", "SignPillar", "PillarTop0_0", "PillarTop0_1", "PillarTop0_2", "PillarBot0_0", "PillarBot0_1", "PillarBot0_2", "GlassCrashed0_0", "GlassCrashed0_1", "GlassCrashed0_2", "GlassCrashed0_3", "GlassCrashed0_4", "GlassCrashed0_5", "boost_anim", "RocketAnim", "Pivot0", "particle_boost", "GeyserBase", "geyser_anim", "PlankCandy0", "PlankCandy1" ] ], 
        t.OBJECTS = [ [ "Tnt1", "BarrelE", "SpikesE", "Removed0", "Removed1", "Plank0", "GlassCrashed0", "GlassCrashed1", "BoostE", "PlankCandy", "PlankBone" ], [ "Tnt1", "BarrelE", "SpikesE", "Removed0", "Removed1", "Plank0", "GlassCrashed0", "GlassCrashed1", "BoostE", "PlankCandy", "PlankBone" ], [ "Tnt1", "BarrelE", "SpikesE", "Removed0", "Removed1", "Plank0", "GlassCrashed0", "GlassCrashed1", "BoostE", "PlankCandy", "PlankBone" ] ], 
        t.FRAMES_ANCHORX = [ .48, .465, .45, .51, .52, .38 ], t.FRAMES_ANCHORY = [ .65, .606, .62, .69, .65, .5 ], 
        t.SUSPEND_BACK_ANCHORX = [ .05, .027, .05, .03, 0, -.125 ], t.SUSPEND_BACK_ANCHORY = [ .5, .47, .5, .5, .5, .56 ], 
        t.SUSPEND_FRONT_ANCHORX = [ .8, .769, .8, .85, .95, .83 ], t.SUSPEND_FRONT_ANCHORY = [ .2, .5, .5, .36, .5, .625 ], 
        t.ARCHORS_X = {
            driver_head: [ .5, .44, .5, .44, .6, .45 ],
            driver_corpse: [ .5, .52, .5, .53, .56, .47 ],
            driver_arm: [ .5, .55, .5, .44, .45, .44 ],
            driver_forearm: [ .5, .54, .5, .5, .35, .47 ],
            driver_hip: [ .5, .52, .5, .5, .59, .6 ],
            driver_shin: [ .5, .33, .5, .37, .43, .38 ]
        }, t.ARCHORS_Y = {
            driver_head: [ .5, .44, .5, .5, .38, .43 ],
            driver_corpse: [ .5, .51, .5, .5, .61, .5 ],
            driver_arm: [ .5, .57, .5, .45, .54, .37 ],
            driver_forearm: [ .5, .44, .5, .5, .5, .43 ],
            driver_hip: [ .5, .5, .5, .45, .53, .55 ],
            driver_shin: [ .5, .48, .5, .5, .45, .5 ]
        }, t.WHEELS = [ [ "Wheel_1_0" ], [ "Wheel_1_0" ], [ "Wheel_3_0" ], [ "Wheel_3_0" ], [ "Wheel_5_0" ], [ "Wheel_6_0" ] ], 
        t;
    }();
    e.AssetsList = f;
    var y = function() {
        function t() {
            this.storage = {};
        }
        return t.prototype.getByKey = function(t) {
            return this.storage[t];
        }, t.prototype.add = function(t, e) {
            this.storage[t] = e;
        }, t.prototype.dispose = function() {
            for (var t in this.storage) this.storage[t] && (this.storage[t] = null);
        }, Object.defineProperty(t, "instance", {
            get: function() {
                return null === t._instance && (t._instance = new t()), t._instance;
            },
            enumerable: !0,
            configurable: !0
        }), t._instance = null, t;
    }();
    e.AssetsStorage = y;
    var g = function(t) {
        function e(e) {
            var i = t.call(this, e) || this;
            return i.gamePadLayer = null, i.bg = new r(i.game), i.bg.interactive = !1, 
            i.bg.scale.set(2), i.race = new r(i.game), i.race.interactive = !1, 
            i.landscapeShapes = new r(i.game, i.race), i.landscape = new r(i.game, i.race), 
            i.objects = new r(i.game, i.race), i.front = new r(i.game, i.race), 
            i.gui = new r(i.game), i.raceCamera = new n.RaceCamera(), i.raceCamera.setup(i.race, o.default.GAME_W, o.default.GAME_H, u.MaxGameCore.instance), 
            i.gamePadLayer = i.game.add.group(), c.default.instance.init(i.gamePadLayer, i.game), 
            i;
        }
        return s(e, t), e.prototype.start = function() {
            t.prototype.start.call(this), this.game.world.addChild(this.bg), this.game.world.addChild(this.race), 
            this.game.world.addChild(this.gui), this.game.world.addChild(this.gamePadLayer), 
            this.raceCamera.setup(this.race, o.default.GAME_W, o.default.GAME_H, u.MaxGameCore.instance);
        }, e.prototype.add = function(t) {
            t.type === a.ObjectTypes.BG ? this.bg.addChild(t.graphic) : t.type === a.ObjectTypes.LANDSCAPE ? this.landscape.addChild(t.graphic) : t.type === a.ObjectTypes.LANDSCAPE_SHAPE ? this.landscapeShapes.addChild(t.graphic) : t.type === a.ObjectTypes.LANDSCAPE_BACK ? this.landscape.addChildAt(t.graphic, 0) : t.type === a.ObjectTypes.CAR ? this.objects.addChild(t.graphic) : t.type === a.ObjectTypes.OBJECT ? this.objects.addChild(t.graphic) : t.type === a.ObjectTypes.BULLET ? this.objects.addChild(t.graphic) : t.type === a.ObjectTypes.EFFECT ? this.front.addChild(t.graphic) : t.type === a.ObjectTypes.CAR_PART ? this.front.addChildAt(t.graphic, 0) : t.type === a.ObjectTypes.FRONT && this.front.addChild(t.graphic);
        }, e.prototype.update = function(e, i, s, o) {
            if (t.prototype.update.call(this, e, i, s, o), s) {
                var a = n.RacesData.TARGET_X, r = n.RacesData.TARGET_Y;
                n.CameraZone.focusedOnPoint ? this.raceCamera.focusOnPoint(a, r) : n.CameraZone.current ? this.raceCamera.focusOnCameraZone(a, r) : this.raceCamera.focusOnCar(a, r, e);
            }
        }, e.prototype.release = function() {
            this.raceCamera.release(), this.raceCamera = null, this.car = null, 
            this.bg = null, this.landscape = null, this.landscapeShapes = null, 
            this.objects = null, this.front = null, this.gui = null;
        }, e;
    }(n.GameView);
    e.MaxGameView = g;
    var m = function() {
        function t() {
            this.complete = new h.Signal();
        }
        return Object.defineProperty(t, "instance", {
            get: function() {
                return null === t._instance && (t._instance = new t()), t._instance;
            },
            enumerable: !0,
            configurable: !0
        }), t.prototype.start = function() {
            this.theme = n.RacesData.map.settings.theme % 3;
            var t = null, e = 0, i = "", s = y.instance, o = f.BG[this.theme];
            for (s.add("Bg0", o[0]), o[1] && s.add("Bg1", o[1]), o[2] && s.add("Bg2", o[2]), 
            t = f.ROAD_LINE[this.theme], e = 0; e < t.length; e++) i = t[e], s.add("road_line" + e.toString(), i);
            for (t = f.PILLAR_LINE[this.theme], e = 0; e < t.length; e++) i = t[e], 
            s.add("pillar_line" + e.toString(), i);
            for (i = f.ROAD_TILE[this.theme], s.add("road_tile", i), t = f.ROAD_SHAPE[this.theme], 
            e = 0; e < t.length; e++) i = t[e], s.add("road" + e.toString(), i);
            for (t = f.DECORS[this.theme], e = 0; e < t.length; e++) i = t[e], s.add(i, i);
            for (t = f.OBJECTS[this.theme], e = 0; e < t.length; e++) i = t[e], 
            this.addObject(i);
            s.add("smoke_part", "smoke_part_anim"), s.add("ground_part", "ground_part_anim"), 
            s.add("car_exp_anim", "CarExplode"), s.add("cloud_anim", "DestCloud"), 
            s.add("SafePointAnim", "SafePointAnim"), s.add("Motor0", "Motor0"), 
            s.add("Motor1", "Motor1"), s.add("glass_exp_anim", "GlassExplode"), 
            this.addCar(n.CarsData.params, !1);
        }, t.prototype.addObject = function(t, e) {
            void 0 === e && (e = "");
            var i = t, s = n.CarsData.geomObj[i];
            return y.instance.add(i + "_data", s), y.instance.add(i, i), s;
        }, t.prototype.addCar = function(t, e) {
            var i, s = y.instance, o = n.Inventory.instance.skin;
            n.RacesData.data.skinId = o;
            var a;
            a = f.WHEELS[o - 1][t.wheels], i = a, s.getByKey(i + "b") || (s.add(i + "b", a), 
            s.add(i + "f", a)), i = "car_wheel" + o.toString(), s.getByKey(i) || s.add(i, a), 
            s.add(a, a), s.add("suspend_back", "suspend_back"), s.add("suspend_front", "suspend_front"), 
            s.add("Car" + o.toString() + "FrameExploded", "Car" + o.toString() + "FrameExploded"), 
            i = "bike_" + o.toString() + "_base", s.getByKey(i) || s.add(i, i), 
            i = "driver_shin", this.parsePart(i), i = "driver_hip", this.parsePart(i), 
            i = "driver_corpse", this.parsePart(i), i = "driver_arm", this.parsePart(i), 
            i = "driver_forearm", this.parsePart(i), i = "driver_head", this.parsePart(i), 
            this.complete.dispatch(this);
        }, t.prototype.parsePart = function(t) {
            var e = {
                x: 0,
                y: 0,
                r: 0 * l.default.TO_RAD,
                w: 1,
                h: 1
            };
            return y.instance.add(t, t), e;
        }, t.prototype.dispose = function() {
            this.complete.removeAll();
        }, t._instance = null, t;
    }();
    e.RaceAssetsLoader = m;
    var v = function() {
        function t(t) {
            void 0 === t && (t = "bg0000"), this.nameTex = "", this._bitmapData = null, 
            this._rect = new Phaser.Rectangle(0, 0, 1, 1), this.nameTex = t + "0000";
        }
        return Object.defineProperty(t.prototype, "bitmapData", {
            get: function() {
                return this._bitmapData = n.GraphicUtil.game.make.sprite(0, 0, n.GraphicUtil.currentAtlass, this.nameTex), 
                this._bitmapData;
            },
            enumerable: !0,
            configurable: !0
        }), Object.defineProperty(t.prototype, "rect", {
            get: function() {
                return this._rect = new Phaser.Rectangle(0, 0, this._bitmapData.width, this._bitmapData.height), 
                this._rect;
            },
            enumerable: !0,
            configurable: !0
        }), t;
    }();
    e.SpriteData = v;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(43), o = i(0), a = i(3), r = i(36), h = i(32), l = i(8), c = i(2), u = i(15), d = function(t) {
        function e() {
            var e = null !== t && t.apply(this, arguments) || this;
            return e.car = null, e.carBuilder = null, e.paused = !1, e.drive = !1, 
            e.finished = !1, e.playerController = null, e.countdown = 0, e.countdownTotal = 0, 
            e.timer = 0, e.signalFinish = null, e.signalLoaded = null, e.pitchPlaying = !1, 
            e.prevPart = 0, e.prevAccel = !1, e.enginePitch = null, e.engineGazNum = 0, 
            e.engineGaz = null, e.engineStart = null, e.engineLoop = null, e.gamePadLayer = null, 
            e;
        }
        return s(e, t), Object.defineProperty(e, "instance", {
            get: function() {
                return null === e._instance && (e._instance = new e()), e._instance;
            },
            enumerable: !0,
            configurable: !0
        }), e.prototype.init = function(e) {
            t.prototype.init.call(this, e), this.physics = new o.MaxPhysics(), this.signalFinish && this.signalFinish.removeAll(), 
            this.pitchPlaying = !1, this.prevPart = 0, this.engineGazNum = Math.round(3 * Math.random()), 
            this.signalFinish = new Phaser.Signal(), this.signalLoaded = new Phaser.Signal(), 
            this.view = new o.MaxGameView(this.game);
        }, e.prototype.add = function(i) {
            if (null !== i) {
                if (t.prototype.add.call(this, i), i.isActive) {
                    var s = e.activatables[i.id];
                    s || (s = [], e.activatables[i.id] = s), s[s.length] = i;
                }
                i.review && (i instanceof o.DriverObject || (e.safed[e.safed.length] = i));
            }
        }, e.prototype.release = function() {
            this.playerController = null, this.playerCar = null, this.car = null, 
            this.finished = !1, this.gamePadLayer = null;
            for (var i in e.activatables) e.activatables[i] && (e.activatables[i] = null);
            h.CameraPathes.instance.clear(), e.targets.splice(0, e.targets.length), 
            e.safed.splice(0, e.safed.length), this.enginePitch && this.enginePitch.stop(), 
            this.pitchPlaying = !1, this.prevPart = 0, this.enginePitch = null, 
            this.stopAllSounds(), o.Drawing.release(), t.prototype.release.call(this);
        }, e.prototype.stopAllSounds = function() {
            this.engineGaz && this.engineGaz.stop(), this.engineGaz = null, this.engineLoop && this.engineLoop.stop(), 
            this.engineLoop = null, this.engineStart && this.engineStart.stop(), 
            this.engineStart = null;
        }, e.prototype.activate = function(t, i) {
            var s = e.activatables[t.toString()];
            if (s) for (var n = 0; n < s.length; n++) {
                var o = s[n];
                o.activate(i);
            }
        }, e.prototype.start = function() {
            t.prototype.start.call(this), this.timer = 0, this.setMap(o.GameData.currentLevel);
        }, e.prototype.setDelayedMasks = function() {
            for (var t = 0; t < o.GraphicUtil.masks.length; t++) {
                var e = o.GraphicUtil.masks[t];
                o.GraphicUtil.maskOwners[t].mask = e;
            }
            o.GraphicUtil.masks = [], o.GraphicUtil.maskOwners = [], this.signalLoaded.dispatch();
        }, e.prototype.calcEngineSound = function(t) {
            if (this.enginePitch) {
                if (this.paused) return void (this.pitchPlaying && (this.pitchPlaying = !1, 
                this.enginePitch.stop()));
                var e = .1, i = .5, s = this.car.dead ? 0 : .5;
                u.default.getInstance().sfx || (s = 0);
                var n = t / 80;
                n > 1 && (n = 1);
                var o = (.1 + .5 * n) * s;
                o < 0 ? o = 0 : o > 1 && (o = 1), n = this.prevPart + .2 * (n - this.prevPart), 
                this.pitchPlaying ? (this.prevPart !== n && (this.enginePitch.volume = o), 
                this.prevPart = n) : (this.enginePitch.play("", 0, o, !0), this.pitchPlaying = !0);
            }
        }, e.prototype.update = function(i) {
            if (!this.playerCar) {
                if (!this.car) return;
                this.playerCar = this.car;
            }
            if (this.calcEngineSound(this.playerCar.backWheel.body.angularVel), 
            null !== this.engineStart && (this.engineStart.isPlaying || null === this.engineLoop && (this.engineLoop = l.default.getInstance().play(c.Sounds.EngineFon, 1, !0))), 
            this.paused) null !== this.engineLoop && (this.engineLoop.volume = 0), 
            null !== this.engineStart && this.engineStart.isPlaying && (this.engineStart.volume = 0), 
            null !== this.engineGaz && (this.engineGaz.stop(), this.engineGaz = null); else if (null !== this.engineLoop) if (this.car.dead) this.engineLoop.volume = 0, 
            null !== this.engineGaz && (this.engineGaz.stop(), this.engineGaz = null); else {
                if (this.engineLoop.volume = u.default.getInstance().sfx ? 1 : 0, 
                null !== this.engineGaz && (this.engineGaz.volume = u.default.getInstance().sfx ? 1 : 0), 
                !this.prevAccel && this.car.accell) {
                    null !== this.engineGaz && (this.engineGaz.stop(), this.engineGaz = null), 
                    this.engineGazNum++, 5 === this.engineGazNum && (this.engineGazNum = 1);
                    var s = "accel0" + this.engineGazNum;
                    this.engineGaz = l.default.getInstance().play(s);
                }
                this.prevAccel = this.car.accell;
            }
            this.paused || (o.RacesData.data.delayForMaks > 0 && (o.RacesData.data.delayForMaks -= i, 
            o.RacesData.data.delayForMaks <= 0 && e.instance.setDelayedMasks()), 
            this.updateIternal(i), t.prototype.update.call(this, i), this.view.update(this.car.speed, 0, !0, i), 
            this.car.frame.graphic.update2(i));
        }, e.prototype.processFinish = function() {
            this.finished || (this.finished = !0, this.signalFinish.dispatch(1), 
            l.default.getInstance().play(c.Sounds.Finish));
        }, e.prototype.updateIternal = function(t) {
            this.paused ? r.default.instance.hideTimer() : this.drive ? this.playerCar.dead || (this.timer += t, 
            r.default.instance.showTimer()) : (this.playerCar.accell || 0 !== this.playerCar.tilt) && (this.drive = !0, 
            r.default.instance.hideControlsHint()), o.RacesData.TARGET_X = this.playerCar.x, 
            o.RacesData.TARGET_Y = this.playerCar.y;
        }, e.prototype.setMap = function(t) {
            t.id = o.GameData.raceId, o.RacesData.map = t, this.prepareAssets();
        }, e.prototype.prepareAssets = function() {
            a.RaceAssetsLoader.instance.complete.add(this.assetsReady, this), a.RaceAssetsLoader.instance.start();
        }, e.prototype.assetsReady = function(t) {
            void 0 === t && (t = null), t && t.dispose(), o.RacesData.data.assetsReady = !0, 
            this.buildLevel();
        }, e.prototype.buildLevel = function() {
            o.RacesData.data.restart();
            var t = new o.RaceBuilder();
            t.complete.add(this.buildReady, this), t.start();
        }, e.prototype.buildReady = function(t) {
            void 0 === t && (t = null), t && t.dispose(), this.createCars();
        }, e.prototype.createCars = function() {
            this.carBuilder || (this.carBuilder = new o.CarBuilder()), this.carBuilder.complete.add(this.carsReady, this), 
            this.carBuilder.createAllCars();
        }, e.prototype.carsReady = function() {
            null != this.carBuilder && this.carBuilder.dispose(), this.carBuilder = null, 
            o.RacesData.data.camera = e.instance.view.raceCamera;
        }, e.prototype.getSpace = function() {
            return n.NapePhysics.space;
        }, e.prototype.restartFromSafePoint = function(t) {
            for (var i = 0; i < e.safed.length; i++) {
                e.safed[i].review();
            }
        }, e.prototype.initialDeactivate = function() {
            for (var t in e.activatables) if (e.activatables[t]) for (var i = e.activatables[t], s = 0; s < i.length; s++) {
                var n = i[s];
                n && (n.isActive || n.activate(!1));
            }
        }, e._instance = null, e.activatables = {}, e.safed = [], e.targets = [], 
        e;
    }(o.GameCore);
    e.MaxGameCore = d;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = i(41), n = i(10), o = i(0), a = i(6), r = i(2), h = i(3), l = i(12), c = function() {
        function t() {}
        return t.createGround = function(e, i, o, a, r, c, u) {
            var d = t.game.add.group();
            d.x = e, d.y = i;
            var p = t.game.add.graphics(0, 0);
            d.addChild(p);
            var f = null;
            if (r && (f = h.AssetsStorage.instance.getByKey("road_tile"))) {
                var y = o[0], g = new n.Point(115e3, 115e3);
                p.beginFill(16711935, .5), p.moveTo(y.x, c + l.default.GAME_H);
                for (var m = o.length, v = 0; v < m; v++) o[v].x < g.x && (g.x = o[v].x), 
                o[v].y < g.y && (g.y = o[v].y), y = o[v], p.lineTo(y.x, y.y);
                p.lineTo(y.x, c + l.default.GAME_H), p.endFill();
                var b = this.game.add.tileSprite(g.x, g.y, p.width, p.height, t.currentAtlass, 100 === u ? "finish0000" : "tile" + this.currentTheme + "0000");
                d.add(b), b.tilePosition.x = -e % 256, b.tilePosition.y = -i % 256, 
                d.addChild(p), t.masks.push(p), t.maskOwners.push(b);
            }
            if (a) {
                var x = null;
                0 === u ? x = "line" + this.currentTheme : 1 === u ? x = h.RaceAssetsLoader.instance.theme > 0 ? "line_top_" + this.currentTheme : "line_wood_g" : 2 === u ? x = "line_bg" : 3 === u && (x = "line_metal_g"), 
                x && (x === "line" + this.currentTheme || 0 === x.indexOf("line_top") ? s.Drawing.drawBitmapPath(x, d, o) : s.Drawing.drawBitmapPath2(x, d, o));
            }
            return d;
        }, t.createCarFrameGraphic = function(t, e) {
            return new o.FrameGraphic(t, e);
        }, t.createCarWheelGraphic = function(t, e, i) {
            return new o.WheelGraphic(t, i);
        }, t.createImageWithObj = function(e, i) {
            if (null === i) return null;
            var s;
            return s = t.game.add.sprite(0, 0, t.currentAtlass, i + "0000"), s.anchor.set(.5), 
            e && (s.position.set(e.x, e.y), s.rotation = a.default.TO_RAD * e.rotation), 
            s;
        }, t.createMovieClip = function(e, i, s, n, o) {
            if (void 0 === s && (s = 12), void 0 === n && (n = !0), void 0 === o && (o = !1), 
            null === i) return null;
            var h;
            return "SafePointAnim" === i || "CarExplode" === i ? (h = t.game.add.sprite(0, 0, t.currentAtlass, "bg0000"), 
            h.animations.add(i, Phaser.Animation.generateFrameNames(i, 0, 28, "", 4)), 
            h.anchor.set(.5), h.animations.getAnimation(i).play(30), h.animations.getAnimation(i).stop()) : "CarExplode" === i ? (h = t.game.add.sprite(0, 0, r.Atlases.Cars, i + "0000"), 
            h.animations.add(i, Phaser.Animation.generateFrameNames(i, 0, 28, "", 4)), 
            h.anchor.set(.5), h.animations.getAnimation(i).play(30), h.animations.getAnimation(i).stop()) : (h = t.game.add.sprite(0, 0, t.currentAtlass, "bg0000"), 
            h.scale.set(.4)), e && (h.position.set(e.x, e.y), h.rotation = a.default.TO_RAD * e.rotation), 
            h;
        }, t.createImage = function(e, i, s, n) {
            if (null === n) return null;
            var l, c = n + "", u = o.Inventory.instance.getSkin();
            return 0 === c.indexOf("driver") || 0 === c.indexOf("suspend") ? (l = t.game.add.sprite(0, 0, r.Atlases.Cars, c + u + "0000"), 
            0 === c.indexOf("suspend") ? -1 !== c.indexOf("back") ? l.anchor.set(h.AssetsList.SUSPEND_BACK_ANCHORX[u - 1], h.AssetsList.SUSPEND_BACK_ANCHORY[u - 1]) : l.anchor.set(h.AssetsList.SUSPEND_FRONT_ANCHORX[u - 1], h.AssetsList.SUSPEND_FRONT_ANCHORY[u - 1]) : l.anchor.set(h.AssetsList.ARCHORS_X[c][u - 1], h.AssetsList.ARCHORS_Y[c][u - 1])) : -1 !== c.indexOf("FrameExploded") ? (l = t.game.add.sprite(0, 0, r.Atlases.Cars, c + "0000"), 
            l.anchor.set(h.AssetsList.FRAMES_ANCHORX[u - 1], h.AssetsList.FRAMES_ANCHORY[u - 1])) : (l = t.game.add.sprite(0, 0, t.currentAtlass, c + "0000"), 
            l.scale.set(.4)), l.rotation = s * a.default.TO_RAD, l;
        }, t.createLandscapeShape = function(e, i, a, r) {
            var h = new o.LandscapeShape(e, i, a), l = o.RacesData.map.settings.theme;
            h.x = e.params.x - i, h.y = e.params.y - a;
            var c = null;
            c = 1 === l ? "tile_stone" : "RoadTile0_1";
            var u = e.params.layer;
            r ? c = "finish" : 1 === u ? c = 3 === l ? "tile_stone" : "tile_bg" + l : 2 === u ? c = "tile" + l : 3 === u ? c = 4 === l ? "tile_shape" : "tile_saw" : 4 === u ? c = 4 === l ? "tile_shape1" : "tile_rivet" : 5 === u ? c = 4 === l ? "tile_shape2" : "tile_rivet_bg" : 6 === u && (c = "tile_stone");
            var d = e.params.vertices, p, f = null;
            r || (0 === u ? 1 === l ? (f = "line_stone_shape", c = "tile_stone") : f = "RoadLine0_4" : 1 === u ? 3 === l ? (c = "tile_stone", 
            f = "line_stone_shape") : (c = "tile_bg" + l, f = "RoadLine0_Bg" + l) : 2 === u ? !0 === e.params.line && (f = "line_top1") : 3 === u ? f = 4 === l ? "line_shape" : "UnLine0" : 4 === u ? f = 4 === l ? "line_shape1" : "line_rivet" : 5 === u ? 4 === l && (f = "line_shape2") : 6 === u && (f = "line_stone_shape"));
            var y = new Array();
            (Math.abs(d[0].x - d[d.length - 1].x) > 4 || Math.abs(d[0].y - d[d.length - 1].y) > 4) && (p = new n.Point(.5 * (d[0].x + d[d.length - 1].x) + i, .5 * (d[0].y + d[d.length - 1].y) + a), 
            y[0] = p);
            var g = new n.Graphics(this.game, 0, 0);
            h.addChildAt(g, 0);
            var m = new n.Point(115e3, 115e3), v = d[0];
            g.beginFill(16776960, .5), g.moveTo(v.x + i, v.y + a);
            var b = d.length, x = 0;
            for (x = 0; x < b; x++) v = d[x], v.x + i < m.x && (m.x = v.x + i), 
            v.y + a < m.y && (m.y = v.y + a), g.lineTo(v.x + i, v.y + a), y && (y[y.length] = new n.Point(v.x + i, v.y + a));
            g.endFill();
            var _ = this.game.add.tileSprite(m.x, m.y, g.width, g.height, t.currentAtlass, c + "0000");
            return _.tilePosition.x = -i % 256, _.tilePosition.y = -a % 256, h.addChildAt(_, 0), 
            t.masks.push(g), t.maskOwners.push(_), f && (p && (y[y.length] = p), 
            -1 === f.indexOf("Bg") ? s.Drawing.drawBitmapPath2(f, h, y) : s.Drawing.drawBitmapPath(f, h, y)), 
            h;
        }, t.game = null, t.currentAtlass = r.Atlases.Theme, t.currentTheme = 0, 
        t.masks = [], t.maskOwners = [], t;
    }();
    e.GraphicUtil = c;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {}
        return t.normalizeAngle = function(t) {
            return t > Math.PI ? t -= 2 * Math.PI : t < -Math.PI && (t += 2 * Math.PI), 
            t;
        }, t.normalizeAngle2 = function(t) {
            return t %= 2 * Math.PI, t > Math.PI ? t -= 2 * Math.PI : t < -Math.PI && (t += 2 * Math.PI), 
            t;
        }, t.normalizeVertices = function(e) {
            var i = {};
            i.className = e.className, i.params = {}, i.params.vertices = [];
            var s = e.params, n = s.x, o = s.y;
            for (var a in s) "vertices" !== a && (i.params[a] = s[a]);
            for (var r = t.TO_RAD * s.rotation, h = s.vertices, l = i.params.vertices, c = h.length, u = 0; u < c; u++) {
                var d = Math.round(h[u].x), p = Math.round(h[u].y);
                if (l[u] = {}, 0 === d && 0 === p) l[u].x = n, l[u].y = o; else {
                    var f = void 0;
                    f = Math.atan2(p, d);
                    var y = Math.sqrt(d * d + p * p);
                    f += r, l[u].x = n + Math.cos(f) * y, l[u].y = o + Math.sin(f) * y;
                }
            }
            return i.params.x = 0, i.params.y = 0, i.params.rotation = 0, i;
        }, t.dist = function(t, e, i, s) {
            return Math.sqrt((t - i) * (t - i) + (e - s) * (e - s));
        }, t.TO_RAD = Math.PI / 180, t.TO_DEG = 180 / Math.PI, t.PIdiv2 = Math.PI / 0, 
        t.PIdiv4 = Math.PI / 4, t.PIdiv4mul3 = 3 * Math.PI / 4, t;
    }();
    e.default = s;
    var n = function() {
        function t() {}
        return t.rand = function(t, e) {
            return t - .5 * e + e * Math.random();
        }, t;
    }();
    e.MyRand = n;
    var o = function() {
        function t() {}
        return t.formatPrice = function(e, i) {
            void 0 === i && (i = "$ ");
            for (var s = 0; e >= 1e3; ) e /= 1e3, ++s;
            return i + e.toString() + t.RANKS[s] + t.PRICE_POSTFIX;
        }, t.formatTime = function(t) {
            var e = t / 60 >> 0, i = e.toString();
            e < 10 && (i = "0" + i), t -= 60 * e, e = t >> 0;
            var s = e.toString();
            return e < 10 && (s = "0" + s), i + ":" + s;
        }, t.PRICE_POSTFIX = "", t.RANKS = [ "", "k", "m", "omg", "wtf" ], t;
    }();
    e.UiStrUtil = o;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = nape.dynamics.InteractionFilter, n = function() {
        function t() {}
        return t.NOTHING = new s(0, 0, 0, 0, 0, 0), t.SENSOR = new s(0, 0, 1, 4369), 
        t.SENS_ONLY_PLAYER = new s(0, 0, 1, 4368), t.TOGGLE = new s(0, 0, 1, 4369), 
        t.WITH_EARTH_ONLY = new s(1, 4369, 0, 0), t.WHEEL = new s(4096, 272, 17, 4369), 
        t.DRIVER_PART = new s(4096, 272), t.BODY_COLLIDER = new s(4096, 272, 17, 4369), 
        t.GROUND = new s(17, 4369, 1, 4369), t.PLAYER_ONLY = new s(256, 4096, 1, 4369), 
        t.WATER = new s(0, 0, 1, 4369), t;
    }();
    e.Filters = n;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = i(15), n = i(39), o = function() {
        function t(t) {
            this.music = null, this.musicKey = null, this.musicStopped = !1, this.musicListen = !1, 
            this.audioInstances = {}, this.sound = t.sound;
        }
        return t.getInstance = function(e) {
            if (null === t.instance) {
                if (!e) throw new Error("Cant create a new instance without a game");
                t.instance = new t(e);
            }
            return t.instance;
        }, t.prototype.play = function(t, e, i) {
            if (void 0 === e && (e = 1), void 0 === i && (i = !1), n.default.isSfxReady) return this.audioInstances.hasOwnProperty(t) || (this.audioInstances[t] = this.sound.add(t)), 
            s.default.getInstance().sfx ? (this.audioInstances[t].play(void 0, void 0, e, i, !0), 
            this.audioInstances[t]) : this.audioInstances[t].play(void 0, void 0, 0, i, !0);
        }, t.prototype.stop = function(t) {
            this.audioInstances.hasOwnProperty(t) && this.audioInstances[t].stop();
        }, t.prototype.playMusic = function(t) {
            if (!s.default.getInstance().music) return void (n.default.isTracksReady ? (this.music = this.sound.play(t, .5, !0), 
            this.music.stop()) : (this.musicListen || (n.default.trackReady.add(this.onMusicReady, this), 
            this.musicListen = !0), this.musicKey = t, this.musicStopped = !0));
            null !== this.music && this.music.name === t || (null !== this.music && this.music.name !== t && this.music.stop(), 
            n.default.isTracksReady ? this.music = this.sound.play(t, .5, !0) : (this.musicListen || (n.default.trackReady.add(this.onMusicReady, this), 
            this.musicListen = !0), this.musicKey = t, this.musicStopped = !1));
        }, t.prototype.onMusicReady = function() {
            n.default.trackReady.remove(this.onMusicReady, this), null === this.musicKey || (this.music = this.sound.play(this.musicKey, .5, !0), 
            this.musicStopped && this.music.stop());
        }, t.prototype.fadeMusicVolume = function(t, e) {
            this.music && this.music.fadeTo(t, e);
        }, t.prototype.stopMusic = function() {
            null !== this.music && this.music.isPlaying && this.music.stop();
        }, t.prototype.toggleSfx = function() {
            s.default.getInstance().sfx = !s.default.getInstance().sfx;
        }, t.prototype.toggleMusic = function() {
            s.default.getInstance().music = !s.default.getInstance().music, s.default.getInstance().music ? (this.music && this.music.play(void 0, void 0, 1, !0), 
            this.musicStopped = !1) : (this.music && this.music.isPlaying && this.stopMusic(), 
            this.musicStopped = !0);
        }, t.instance = null, t;
    }();
    e.default = o;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = nape.phys.Material, n = function() {
        function t() {}
        return t.DEFAULT = new s(), t.GROUND = new s(), t.WIEGHTLESS = new s(0, 1, 2, .001), 
        t.TUMBEWEED = new s(0, 1, 2, .5), t.GBARREL = new s(0, 1, 2, .5), t;
    }();
    e.Materials = n;
}, function(t, e, i) {
    (function(e) {
        t.exports = e.Phaser = i(61);
    }).call(e, i(29));
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = nape.callbacks.CbType, n = function() {
        function t() {}
        return t.WHEEL = new s(), t.BODY_COLLIDER = new s(), t.ZONE_FINISH = new s(), 
        t.COIN = new s(), t.DESTOYED = new s(), t.TOGGLE = new s(), t.TOGGLE_OFF = new s(), 
        t.GROUND = new s(), t.DRIVER = new s(), t.DRIVER_PART = new s(), t.SAFE_POINT = new s(), 
        t.SPIKES = new s(), t.SAW = new s(), t.BARREL = new s(), t.WOOD = new s(), 
        t.WATER = new s(), t.GLASS = new s(), t.BOOST = new s(), t.GEYSER = new s(), 
        t;
    }();
    e.CbTypes = n;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {}
        return t.GAME_W = 720, t.GAME_H = 480, t.DISPLAY_W = 720, t.DISPLAY_H = 480, 
        t.CAR_ED_SAVE = "mrce", t.ED_SAVE = "mre", t;
    }();
    e.default = s;
}, function(t, e, i) {
    (function(e) {
        t.exports = e.PIXI = i(60);
    }).call(e, i(29));
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0, i(13), i(10);
    var n = i(17), o = function(t) {
        function e(e, i, s, o, a, r) {
            void 0 === r && (r = null);
            var h = t.call(this, e) || this;
            return h._enable = !0, h._graphics = null, h._texts = null, h.inputEnableChildren = !0, 
            h._graphics = h.game.add.group(h), h._texts = h.game.add.group(h), h.btn = h.game.add.button(0, 0, r, o, a), 
            h.btn.anchor.set(.5), h._graphics.addChild(h.btn), h.label = new n.default(h.game, 0, 2, i, s, 70, 40), 
            h.label.anchor.set(.5), h._texts.addChild(h.label), null !== o && null !== a && h.label.events.onInputDown.add(o, a), 
            h.game.add.existing(h), h;
        }
        return s(e, t), e.prototype.setText = function(t) {
            this.label.setText(t);
        }, e.prototype.setFrames = function(t, e, i, s) {
            this.btn.setFrames(t, e, i, s);
        }, e.prototype.destroy = function(e) {
            this.id = null, this.label = null, this.btn = null, this._graphics = null, 
            this._texts = null, t.prototype.destroy.call(this, e);
        }, Object.defineProperty(e.prototype, "enable", {
            get: function() {
                return this._enable;
            },
            set: function(t) {
                this._enable !== t && (this._enable = t, this.btn.inputEnabled = this._enable, 
                this._enable ? (this.btn.tint = 16777215, this.label.tint = 16777215) : (this.btn.tint = 10066329, 
                this.label.tint = 10066329));
            },
            enumerable: !0,
            configurable: !0
        }), e;
    }(Phaser.Group);
    e.default = o;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = i(2), n = i(0), o = function() {
        function t(t, e, i) {
            var n = this;
            this.musicOn = !0, this.sfxOn = !0, this.carSaves = {}, this.game = t, 
            this.callback = e, this.callbackContext = i, this.game.storage.getItem(s.Constants.STORAGE_KEY).then(function(t) {
                null === t || void 0 === t ? (n.initFirstSave(), n.callback && n.callbackContext && n.callback.call(n.callbackContext)) : n.restore();
            });
        }
        return t.prototype.initFirstSave = function() {
            this.sfxOn = !0, this.musicOn = !0, n.Inventory.instance.init(), this.save();
        }, t.getInstance = function(e, i, s) {
            return t.instance ? s && i.call(s) : t.instance = new t(e, i, s), t.instance;
        }, Object.defineProperty(t.prototype, "music", {
            get: function() {
                return this.musicOn;
            },
            set: function(t) {
                this.musicOn = t, this.save();
            },
            enumerable: !0,
            configurable: !0
        }), Object.defineProperty(t.prototype, "sfx", {
            get: function() {
                return this.sfxOn;
            },
            set: function(t) {
                this.sfxOn = t, this.save();
            },
            enumerable: !0,
            configurable: !0
        }), t.prototype.save = function() {
            var t = JSON.stringify({
                m: this.musicOn,
                sf: this.sfxOn,
                invsav: n.Inventory.instance.save
            }), e = this.hash(t);
            this.game.storage.setItem(s.Constants.STORAGE_KEY, t), this.game.storage.setItem(s.Constants.STORAGE_KEY + "h", e);
        }, t.prototype.restore = function() {
            var t = this, e = this.game.storage.getItem(s.Constants.STORAGE_KEY), i = this.game.storage.getItem(s.Constants.STORAGE_KEY + "h"), o, a;
            Promise.all([ e, i ]).then(function(e) {
                if (o = e[0] || "", a = e[1] || "0", "" === o) return t.initFirstSave(), 
                void (t.callback && t.callbackContext && t.callback.call(t.callbackContext));
                if (a !== t.hash(o)) return t.initFirstSave(), void (t.callback && t.callbackContext && t.callback.call(t.callbackContext));
                if (o && "" !== o) try {
                    var i = JSON.parse(o);
                    t.musicOn = i.m, t.sfxOn = i.sf, n.Inventory.instance.save = i.invsav, 
                    n.Inventory.instance.restore();
                } catch (e) {
                    t.initFirstSave();
                } else t.initFirstSave();
                t.callback && t.callbackContext && t.callback.call(t.callbackContext);
            });
        }, t.prototype.hash = function(t) {
            var e = 0, i, s, n;
            if (0 === t.length) return e.toString();
            for (i = 0, n = t.length; i < n; i++) s = t.charCodeAt(i), e = (e << 5) - e + s, 
            e |= 0;
            return e.toString();
        }, t;
    }();
    e.default = o;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(2), o = i(22), a = function(t) {
        function e(i, s, a, r) {
            var h = t.call(this, i) || this;
            h.alpha = 0, h.beginFill(s, 1), h.drawRect(0, 0, h.game.width, h.game.height), 
            h.endFill(), o.default.Name !== a && (e.prevState = a);
            var l = h.game.add.text(h.game.width / 2, h.game.height / 2, "LOADING...", n.Constants.styleCredits0);
            l.anchor.set(.5), h.addChild(l), i.add.existing(h);
            var c = h.game.add.tween(h);
            return c.to({
                alpha: 1
            }, 100), c.onComplete.add(function() {
                i.state.start(a, !0, !1, r);
            }), c.start(), h;
        }
        return s(e, t), e.prevState = "menu", e;
    }(Phaser.Graphics);
    e.default = a;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0, i(13), i(10);
    var n = function(t) {
        function e(e, i, s, n, o, a, r) {
            var h = t.call(this, e, i, s, n, o) || this;
            return h.maxWidth = a, h.maxHeight = r, h.game.add.existing(h), h;
        }
        return s(e, t), e.prototype.setText = function(e) {
            return t.prototype.setText.call(this, e), (this.maxWidth || this.maxHeight) && this.makeFontFit(), 
            this;
        }, e.prototype.setMaxSize = function(t, e) {
            this.maxWidth = t, this.maxHeight = e;
        }, e.prototype.makeFontFit = function() {
            for (var t = 10, e; this.width > this.maxWidth || this.height > this.maxHeight; ) {
                if ((e = parseInt(this.fontSize.toString().replace("px", ""), 10) - 1) < 10) {
                    e = 10, this.fontSize = e;
                    break;
                }
                this.fontSize = e;
            }
        }, e;
    }(Phaser.Text);
    e.default = n;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = i(6), n = nape.constraint.PivotJoint, o = nape.geom.GeomPoly, a = nape.geom.GeomPolyList, r = nape.geom.Vec2, h = nape.phys.Body, l = nape.phys.BodyList, c = nape.phys.BodyType, u = nape.shape.Circle, d = nape.shape.Polygon, p = function() {
        function t() {}
        return t.disposeBody = function(e) {
            t.clearUserData(e), e.cbTypes.clear(), e.compound ? e.compound = null : e.space = null;
        }, t.stopBody = function(t, e) {
            void 0 === e && (e = !0), t.type === c.DYNAMIC && (t.torque = 0), t.velocity.x = 0, 
            t.velocity.y = 0, t.angularVel = 0, e || (t.allowMovement = t.allowRotation = e);
        }, t.setupStartPos = function(t) {
            t.userData.sx = t.position.x, t.userData.sy = t.position.y, t.userData.sr = t.rotation;
        }, t.resetStartPos = function(t) {
            t.position.x = t.userData.sx, t.position.y = t.userData.sy, t.rotation = t.userData.sr;
        }, t.clearUserData = function(t) {
            for (var e in t.userData) t.userData.hasOwnProperty(e) && (t.userData[e] = null);
        }, t.createRectBody = function(e, i, n, o, a, r) {
            void 0 === a && (a = null), void 0 === r && (r = null);
            var h = new d(d.box(o.width, o.height, !0), r, i);
            h.sensorEnabled = n;
            var l = t.createBody(e, o.x, o.y, s.default.TO_RAD * o.rotation, a);
            return l.shapes.add(h), l;
        }, t.createRectBodyWH = function(e, i, s, n, o, a, r, h, l, c) {
            void 0 === a && (a = 0), void 0 === r && (r = 0), void 0 === h && (h = 0), 
            void 0 === l && (l = null), void 0 === c && (c = null);
            var u = new d(d.box(n, o, !0), c, i);
            u.sensorEnabled = s;
            var p = t.createBody(e, a, r, h, l);
            return p.shapes.add(u), p;
        }, t.createRegularBody = function(e, i, s, n, o, a, r, h, l, c, u) {
            void 0 === r && (r = 0), void 0 === h && (h = 0), void 0 === l && (l = 0), 
            void 0 === c && (c = null), void 0 === u && (u = null);
            var p = new d(d.regular(.5 * n, .5 * o, a, 0, !0), u, i);
            p.sensorEnabled = s;
            var f = t.createBody(e, r, h, l, c);
            return f.shapes.add(p), f;
        }, t.createBody = function(t, e, i, s, n) {
            void 0 === e && (e = 0), void 0 === i && (i = 0), void 0 === s && (s = 0), 
            void 0 === n && (n = null);
            var o = new h(t, r.weak(e, i));
            return o.rotation = s, null != n && o.cbTypes.add(n), o;
        }, t.createCircleBody = function(e, i, s, n, o, a, r, h, l) {
            void 0 === o && (o = 0), void 0 === a && (a = 0), void 0 === r && (r = 0), 
            void 0 === h && (h = null), void 0 === l && (l = null);
            var c = new u(n, null, l, i);
            c.sensorEnabled = s;
            var d = t.createBody(e, o, a, r, h);
            return null != h && d.cbTypes.add(h), d.shapes.add(c), d;
        }, t.bodiesInCircle = function(e, i, s, n, o) {
            return void 0 === n && (n = !1), void 0 === o && (o = null), t.bodyList.clear(), 
            e.bodiesInCircle(i, s, n, o, t.bodyList), t.bodyList;
        }, t.bodiesUnderPoint = function(e, i, s) {
            return void 0 === s && (s = null), t.bodyList.clear(), e.bodiesUnderPoint(i, s, t.bodyList), 
            t.bodyList;
        }, t.createPolyBody = function(e, i, s, n) {
            var a, l;
            e instanceof Array ? (l = e, a = new h(n)) : (l = e.vertices, a = new h(n, r.weak(e.x, e.y)));
            for (var c = l.length, u = [], p = 0; p < c; p++) u[p] = r.get(l[p].x, l[p].y);
            var f = new o(u);
            if (f.isConvex()) a.shapes.add(new d(f, i, s)), f.dispose(); else for (f.convexDecomposition(!1, t.geomPolyList), 
            f.dispose(); !t.geomPolyList.empty(); ) f = t.geomPolyList.pop(), a.shapes.add(new d(f, i, s)), 
            f.dispose();
            return a;
        }, t.createPivot = function(t, e, i) {
            return new n(t, e, t.worldPointToLocal(i, !0), e.worldPointToLocal(i, !0));
        }, t.disposeJoint = function(t) {
            t.active = !1, t.space = null, t.body1 = null, t.body2 = null;
        }, t.createPatherBody = function(t, e, i, s) {
            e = e.copy(), e.density = t.params.density;
            var n = new h(t.params.isStatic ? c.STATIC : c.DYNAMIC, r.weak(t.params.x, t.params.y)), a = [ r.get(), r.get(), r.get(), r.get() ], l = r.get(), u = r.get(), p = t.params.vertices, f, y = p.length, g;
            for (f = 0; f < y - 1; f++) {
                if (l.setxy(p[f + 1].x - p[f].x, p[f + 1].y - p[f].y), 0 === f ? (g = l.angle + .5 * Math.PI, 
                a[0].x = p[f].x - .5 * s * Math.cos(g), a[0].y = p[f].y - .5 * s * Math.sin(g), 
                a[1].x = p[f].x + .5 * s * Math.cos(g), a[1].y = p[f].y + .5 * s * Math.sin(g)) : (a[0].x = a[3].x, 
                a[0].y = a[3].y, a[1].x = a[2].x, a[1].y = a[2].y), f === y - 2) g = l.angle + .5 * Math.PI, 
                a[3].x = p[f + 1].x - .5 * s * Math.cos(g), a[3].y = p[f + 1].y - .5 * s * Math.sin(g), 
                a[2].x = p[f + 1].x + .5 * s * Math.cos(g), a[2].y = p[f + 1].y + .5 * s * Math.sin(g); else {
                    l.muleq(-1 / l.length), u.setxy(p[f + 2].x - p[f + 1].x, p[f + 2].y - p[f + 1].y), 
                    u.muleq(1 / u.length);
                    var m = r.get(l.x + u.x, l.y + u.y);
                    g = m.angle, a[3].x = p[f + 1].x - .5 * s * Math.cos(g), a[3].y = p[f + 1].y - .5 * s * Math.sin(g), 
                    a[2].x = p[f + 1].x + .5 * s * Math.cos(g), a[2].y = p[f + 1].y + .5 * s * Math.sin(g), 
                    m.dispose();
                }
                var v = new o(a), b = void 0;
                if (v.isConvex()) b = new d(a, e, i), b.body = n; else {
                    var x = a[3];
                    a[3] = a[2], a[2] = x, b = new d(a, e, i), b.body = n;
                }
            }
            return l.dispose(), u.dispose(), a[0].dispose(), a[1].dispose(), a[2].dispose(), 
            a[3].dispose(), a = null, n.align(), n;
        }, t.geomPolyList = new a(), t.bodyList = new l(), t;
    }();
    e.NapeUtil = p;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0, i(13), i(10);
    var n = i(2), o = i(23), a = i(21), r = i(14), h = i(15), l = i(8), c = i(16), u = i(4), d = i(0), p = i(30), f = i(17), y = i(36), g = i(22), m = i(3), v = i(27), b = i(12), x = i(24), _ = function(t) {
        function e() {
            var i = t.call(this) || this;
            return i.name = e.Name, i.popup = null, i.black = null, i.transition = null, 
            i.bike = null, i._armatureDisplay = null, i.loader = null, i.waitForFile = !1, 
            i;
        }
        return s(e, t), e.initDragonBones = function(t) {
            if (!e.dbInited) {
                var i = t.cache.getJSON(n.JSONData.DBBike), s = t.cache.getJSON(n.JSONData.DBBike_Texture), o = t.cache.getImage(p.default.DBBike, !0).base;
                dragonBones.PhaserFactory.factory.parseDragonBonesData(i), dragonBones.PhaserFactory.factory.parseTextureAtlasData(s, o), 
                e.dbInited = !0;
            }
        }, e.prototype.onPlayNextLevel = function() {
            l.default.getInstance().play(n.Sounds.Click);
            window.parent.gdsdk.showAd();
            if ( o.default.LevelNum + 1 >= d.RacesData.MAP_COUNT) {
                this.fadeToChooseZone();
            } else {
                o.default.LevelNum++;
                var t = o.default.LevelNum;
                o.default.CurrentLevel = n.JSONData.levelsList[t], d.GameData.raceId = t + 1, 
                d.GameData.currentLevel = null;
                if (this.game.cache.checkJSONKey(o.default.CurrentLevel)) {
                    d.GameData.currentLevel = this.game.cache.getJSON(
                        o.default.CurrentLevel);
                } else {
                    d.GameData.currentLevel = null,
                        this.loader = new Phaser.Loader(
                            this.game), this.loader.onFileComplete.add(
                        this.fileLevelComplete, this),
                        this.loader.json(o.default.CurrentLevel,
                            'assets/levels/' + o.default.CurrentLevel +
                            '.json'),
                        this.loader.start();
                }
                this.fadeToGameplay();
            }
        }, e.prototype.fileLevelComplete = function(t, e, i, s, n) {
            e === o.default.CurrentLevel && (d.GameData.currentLevel = this.game.cache.getJSON(o.default.CurrentLevel), 
            this.loader.onFileComplete.remove(this.fileLevelComplete, this), this.loader = null, 
            this.waitForFile && this.fadeToGameplay());
        }, e.prototype.fadeToGameplay = function(t) {
            void 0 === t && (t = !1), null !== d.GameData.currentLevel ? (d.GraphicUtil.currentTheme = d.GameData.currentLevel.settings.theme, 
            new c.default(this.game, 0, e.Name)) : (new c.default(this.game, 0, null), 
            this.waitForFile = !0);
        }, e.prototype.fadeToChooseZone = function(t) {
            void 0 === t && (t = !1), this.onChooseZone();
        }, e.prototype.init = function() {
            window.parent.gdsdk.hideBanner();
            var i = this;
            t.prototype.init.call(this), this.game.world.removeAll(), e.loadedLevel = !1, 
            e.initDragonBones(this.game), this.initData(), this.game.time.advancedTiming = !0, 
            d.GraphicUtil.game = this.game, u.MaxGameCore.instance.init(this.game), 
            d.CarsData.geom[1] = this.game.cache.getJSON(n.JSONData.Bike), u.MaxGameCore.instance.signalFinish.add(this.onCallPopup, this), 
            u.MaxGameCore.instance.start(), y.default.instance.init(this.game.add.group(), this.game), 
            this.black = this.game.add.graphics(0, 0), this.black.beginFill(0, 1), 
            this.black.drawRect(0, 0, this.game.width, this.game.height), this.black.endFill();
            var s = this.game.add.text(this.game.width / 2, this.game.height / 2, "LOADING...", n.Constants.styleCredits0);
            s.anchor.set(.5), this.black.addChild(s), this.transition = this.game.add.tween(this.black), 
            this.transition.to({
                alpha: 0
            }, 100, Phaser.Easing.Linear.None, !1, 500), this.transition.onComplete.add(function() {
                if (e.loadedLevel = !0, i.hardRestart(), i.black.destroy(), i.black = null, 
                i.transition = null, b.default.isDesktop) {
                    i.game.input.keyboard.addKey(Phaser.Keyboard.SPACEBAR).onUp.add(i.onSpace, i);
                    i.game.input.keyboard.addKey(Phaser.Keyboard.P).onUp.add(i.onPause, i);
                    i.game.input.keyboard.addKey(Phaser.Keyboard.R).onUp.add(i.onR, i);
                } else i.game.input.onDown.add(i.onSpaceMobile, i);
                -1 === e.currCar && (e.currCar = Math.round(2 * Math.random())), 
                y.default.instance.signalRestart.add(i.hardRestart, i), y.default.instance.signalPause.add(i.onPause, i), 
                y.default.instance.signalToggleMusic.add(i.onToggleMusic, i), u.MaxGameCore.instance.paused = !1, 
                u.MaxGameCore.instance.enginePitch = l.default.getInstance().play(n.Sounds.Engine1, .1, !0);
            }), u.MaxGameCore.instance.signalLoaded.removeAll(), u.MaxGameCore.instance.signalLoaded.addOnce(function() {
                this.transition.start(), u.MaxGameCore.instance.paused = !0;
            }, this), l.default.getInstance().playMusic(n.Sounds.GameMusic);
        }, e.prototype.create = function() {
            t.prototype.create.call(this), this.resize();
        }, e.prototype.onMoreGames = function() {
            window.open(v.default.getInstance().getUrl(v.default.YEP10), "_blank");
        }, e.prototype.setNewViewCar = function() {
            e.currCar++, e.currCar >= 2 && (e.currCar = 0), null !== this._armatureDisplay && this._armatureDisplay.destroy();
            var t = "biker" + e.currCar + "_anim_btn";
            this._armatureDisplay = dragonBones.PhaserFactory.factory.buildArmatureDisplay(t), 
            this._armatureDisplay.x = 0, this._armatureDisplay.y = 150, this._armatureDisplay.animation.play("animation", 0), 
            this.popup.addChild(this._armatureDisplay);
        }, e.prototype.hardRestart = function() {
            y.default.instance.hideControlsHint(), y.default.instance.continueShow = !1, 
            y.default.instance.helperShow = !1, 1 === d.GameData.raceId && y.default.instance.showControlsHint(), 
            u.MaxGameCore.instance.car.review(), u.MaxGameCore.instance.restart(), 
            u.MaxGameCore.instance.drive = !1, u.MaxGameCore.instance.finished = !1, 
            y.default.instance.showTimer(), u.MaxGameCore.instance.timer = 0, u.MaxGameCore.instance.car.callbackDie = y.default.instance.showDeathHint, 
            u.MaxGameCore.instance.car.callbackStunt = y.default.instance.showFlipMsg, 
            u.MaxGameCore.instance.car.callbackContext = y.default.instance, this.closePopup();
        }, e.prototype.onSpaceMobile = function() {
            u.MaxGameCore.instance.finished || u.MaxGameCore.instance.car.dead && (u.MaxGameCore.instance.paused || (y.default.instance.hideControlsHint(), 
            u.MaxGameCore.instance.car.safeId >= 0 ? (u.MaxGameCore.instance.car.review(), 
            u.MaxGameCore.instance.restartFromSafePoint(u.MaxGameCore.instance.car.safeId)) : this.hardRestart()));
        }, e.prototype.onSpace = function() {
            e.isAdsPause || (u.MaxGameCore.instance.finished ? this.onPlayNextLevel() : u.MaxGameCore.instance.car.dead && (u.MaxGameCore.instance.paused || (y.default.instance.hideControlsHint(), 
            u.MaxGameCore.instance.car.safeId >= 0 ? (u.MaxGameCore.instance.car.review(), 
            u.MaxGameCore.instance.restartFromSafePoint(u.MaxGameCore.instance.car.safeId)) : this.hardRestart())));
        }, e.prototype.onR = function() {
            e.isAdsPause || this.hardRestart();
        }, e.prototype.onPause = function() {
            e.isAdsPause || u.MaxGameCore.instance.finished || this.onCallPopup(0);
        }, e.prototype.onToggleMusic = function() {
            this.toggleMusic();
        }, e.prototype.toggleMusic = function() {
            h.default.getInstance().music ? l.default.getInstance().toggleMusic() : h.default.getInstance().sfx ? l.default.getInstance().toggleSfx() : (l.default.getInstance().toggleSfx(), 
            l.default.getInstance().toggleMusic()), y.default.instance.updateSoundButtons(), 
            l.default.getInstance().play(n.Sounds.Click);
        }, e.prototype.setFields = function(t) {
            var e = d.RacesData.data, i = new r.default(this.game, "", n.Constants.styleTime, null, this, a.default.Garage);
            i.setFrames("bg0000", "bg0000", "bg0000", "bg0000"), t.addChild(i), 
            i.y = 20, i.label.setMaxSize(200, 50), i.label.stroke = "#000000", i.label.strokeThickness = 2;
            var s = this.game.add.sprite(-133, -76, a.default.Garage, "star00000"), o = this.game.add.sprite(0, -88, a.default.Garage, "star00000"), h = this.game.add.sprite(133, -76, a.default.Garage, "star00000");
            s.anchor.set(.5), o.anchor.set(.5), h.anchor.set(.5), s.scale.set(.9), 
            h.scale.set(.9), s.angle = -10, h.angle = 10;
            var c = this.game.add.sprite(-133, -76, a.default.Garage, "star10000");
            c.anchor.set(.5);
            var u = this.game.add.sprite(0, -88, a.default.Garage, "star10000");
            u.anchor.set(.5);
            var p = this.game.add.sprite(133, -76, a.default.Garage, "star10000");
            p.anchor.set(.5), c.angle = -10, p.angle = 10;
            var f = new r.default(this.game, "0", n.Constants.styleTime, null, null);
            f.x = -133, f.y = -6;
            var y = new r.default(this.game, "0", n.Constants.styleTime, null, null);
            y.y = -16;
            var g = new r.default(this.game, "0", n.Constants.styleTime, null, null);
            g.x = 133, g.y = -6, t.addChild(s), t.addChild(o), t.addChild(h), t.addChild(c), 
            t.addChild(u), t.addChild(p), t.addChild(f), t.addChild(y), t.addChild(g);
            var m = d.RacesData.map.settings.prizes, v = m.split(",");
            f.setText(v[2] + " sec."), y.setText(v[1] + " sec."), g.setText(v[0] + " sec.");
            var b = e.stars;
            c.visible = b > 0, u.visible = b > 1, p.visible = b > 2, c.scale.set(.9), 
            p.scale.set(.9);
            var x, _ = 200;
            b > 0 && (c.scale.set(3), c.alpha = 0, x = this.game.add.tween(c), x.onComplete.addOnce(function() {
                l.default.getInstance().play(n.Sounds.Explode2), d.RacesData.data.camera.shakeContainer(this.popup);
            }, this), x.to({
                alpha: 1
            }, 400, Phaser.Easing.Linear.None, !0, _ - 150), x = this.game.add.tween(c.scale), 
            x.to({
                x: .9,
                y: .9
            }, 400, Phaser.Easing.Back.Out, !0, _), _ += 400), b > 1 && (u.scale.set(3), 
            u.alpha = 0, x = this.game.add.tween(u), x.onComplete.addOnce(function() {
                l.default.getInstance().play(n.Sounds.Explode1), d.RacesData.data.camera.shakeContainer(this.popup);
            }, this), x.to({
                alpha: 1
            }, 400, Phaser.Easing.Linear.None, !0, _ - 100), x = this.game.add.tween(u.scale), 
            x.to({
                x: 1,
                y: 1
            }, 400, Phaser.Easing.Back.Out, !0, _), _ += 700), b > 2 && (p.scale.set(3), 
            p.alpha = 0, x = this.game.add.tween(p), x.onComplete.addOnce(function() {
                l.default.getInstance().play(n.Sounds.Explode2), d.RacesData.data.camera.shakeContainer(this.popup);
            }, this), x.to({
                alpha: 1
            }, 400, Phaser.Easing.Linear.None, !0, _ - 100), x = this.game.add.tween(p.scale), 
            x.to({
                x: .9,
                y: .9
            }, 400, Phaser.Easing.Back.Out, !0, _), _ += 1e3);
            var w = Math.ceil(100 * e.timer), P = w / 100 >> 0;
            w -= 100 * P;
            var C = this.game.add.sprite(200, 90, a.default.Garage, "improved_bg0000");
            if (C.anchor.set(.5), t.addChild(C), C.visible = e.improved, C.alpha = 0, 
            e.improved) {
                var T = new r.default(this.game, "NEW BEST TIME", n.Constants.styleBestTime, null, null);
                T.angle = 25, T.y = -25, C.addChild(T);
                var S = new r.default(this.game, P.toString() + "." + w.toString() + " sec", n.Constants.styleBestTime, null, null);
                S.angle = 25, S.x = -8, S.y = -5, C.addChild(S), T.label.setShadow(1, 1, "rgba(0,0,0,0.8)"), 
                S.label.setShadow(1, 1, "rgba(0,0,0,0.8)");
                var A = C.x, E = C.y;
                C.x = -500, C.alpha = 0;
                this.game.add.tween(C).to({
                    x: A,
                    y: E,
                    alpha: 1
                }, 250, Phaser.Easing.Back.InOut, !0);
            }
            i.setText("Your time: " + P + "." + w + " sec.");
        }, e.prototype.postRace = function(t) {
            var e = d.RacesData.data;
            e.timer = u.MaxGameCore.instance.timer;
            var i = 0, s, n = d.RacesData.map.settings.prizes;
            if (0 === n.length); else {
                s = n.split(",");
                var o = void 0, a = void 0;
                for (o = 0; o < s.length; o++) a = parseFloat(s[o]), e.timer <= a && i++;
            }
            if (e.stars = i, e.improved = d.Inventory.instance.setRaceResult(d.GameData.raceId, i, e.timer), 
            e.improved) {
                var r = 1e3 + 50 * (d.RacesData.map.id - 1);
                if (s) {
                    var l = parseFloat(s[0]) - 5, c = parseFloat(s[s.length - 1]) + 10, p = c - l, f = c - e.timer;
                    f < 0 ? f = 0 : f > p && (f = p), r += (3e3 + 100 * (d.RacesData.map.id - 1)) * f / p;
                }
                var y = d.Inventory.instance.setScore(d.GameData.raceId, r);
            }
            this.setFields(t), h.default.getInstance().save();
        }, e.prototype.onCallPopup = function(t) {
            if (u.MaxGameCore.instance.paused) return void this.closePopup();
            this.createPopup(), 1 !== t && (u.MaxGameCore.instance.paused = !0, 
            y.default.instance.flipTexts.alpha = 0);
            var i = null, s = "GAME PAUSED", h = o.default.LevelNum, l = null;
            if (1 === t) {
                s = h + 1 < 10 ? "LEVEL 0" + (h + 1) + " COMPLETE" : "LEVEL " + (h + 1) + " COMPLETE", 
                this.setNewViewCar(), l = new r.default(this.game, s, n.Constants.styleFinish, null, null, a.default.Garage), 
                l.y = -220, l.label.stroke = "#000000", l.label.strokeThickness = 2;
                var c = new f.default(this.game, 0, 2, s, n.Constants.styleFinish);
                if (c.anchor.set(.5), l.label.parent.addChildAt(c, 0), c.stroke = "#FFFFFF", 
                c.strokeThickness = 5, 2 !== e.currCar) {
                    var d = null;
                    d = new r.default(this.game, "CHANGE BIKE", n.Constants.styleFinish1, this.onGarage, this, a.default.Garage), 
                    d.y = 190, d.setFrames("orange_btn_big0000", "orange_btn_big0000", "orange_btn_big0000", "orange_btn_big0000"), 
                    d.label.setMaxSize(200, 40), d.label.y = -1, d.label.setText("CHANGE BIKE"), 
                    d.label.setShadow(1, 1, "rgba(0,0,0,0.8)", 5), this.popup.getChildAt(1).addChild(d);
                }
                y.default.instance.timer.visible = !1;
            } else {
                window.parent.gdsdk.showBanner();
                i = this.game.add.sprite(0, 3, a.default.Garage, "bg0000"), i.anchor.set(.5), 
                i.scale.set(1, 1.4), this.popup.getChildAt(1).addChild(i), l = new r.default(this.game, s, n.Constants.stylePause, null, this, a.default.Garage), 
                l.y = -145, l.label.stroke = "#000000", l.label.strokeThickness = 2;
                var p = this.game.add.group();
                this.popup.getChildAt(1).addChild(p), this.setPauseViewCar(p);
            }
            l.setFrames("bg0000", "bg0000", "bg0000", "bg0000"), this.popup.getChildAt(1).addChild(l);
            var g = new r.default(this.game, "", n.Constants.styleCredits1, this.onChooseZone, this, a.default.Garage);
            g.x = -270, g.y = 200, g.setFrames("orange_btn0000", "orange_btn0000", "orange_btn0000", "orange_btn0000"), 
            g.scale.set(.8);
            var m = this.game.add.sprite(0, -11, a.default.Garage, "exit_btn0000");
            m.anchor.set(.5), g.label.parent.addChild(m), this.popup.getChildAt(1).addChild(g);
            var v = new r.default(this.game, "", n.Constants.stylePopBtn2, 1 === t ? this.onPlayNextLevel : this.onResume, this, a.default.Garage);
            v.x = 270, v.y = 200, v.setFrames("orange_btn0000", "orange_btn0000", "orange_btn0000", "orange_btn0000"), 
            v.scale.set(.8);
            var b = this.game.add.sprite(0, -7, a.default.Garage, "next_btn0000");
            if (b.anchor.set(.5), v.label.parent.addChild(b), this.popup.getChildAt(1).addChild(v), 
            1 === t) {
                var x = this.game.add.group();
                this.popup.getChildAt(1).addChild(x), this.postRace(x);
            }
            this.resizePopup(1);
        }, e.prototype.disposePopup = function() {
            this.popup && this.popup.destroy(), this.popup = null, u.MaxGameCore.instance.paused = !1, 
            y.default.instance.showTimer();
        }, e.prototype.backgroundPopup = function() {
            this.popup = this.game.add.sprite(350, 250, a.default.Garage, "bg0000"), 
            this.popup.anchor.set(.5);
            var t = this.game.add.sprite(0, 0, a.default.Garage, "bg0000");
            t.width = this.game.width, t.height = this.game.height, t.inputEnabled = !0, 
            t.anchor.set(.5), this.popup.addChild(t), this.world.addChild(y.default.instance.container), 
            y.default.instance.hideTimer();
        }, e.prototype.createPopup = function() {
            null !== this.popup && this.disposePopup(), this.backgroundPopup();
            var t = this.game.add.sprite(0, 0, a.default.Garage, "0popup_bg0000");
            t.anchor.set(.5), this.popup.addChild(t);
        }, e.prototype.resizePopup = function(t) {
            if (null !== this.popup) {
                var e = this.popup.removeChildAt(0);
                e.width = this.game.width, e.height = this.game.height, this.popup.x = this.world.bounds.centerX, 
                this.popup.y = this.world.bounds.centerY, this.popup.addChildAt(e, 0);
            }
        }, e.prototype.closePopup = function() {
            this.disposePopup();
        }, e.prototype.onResume = function() {
            window.parent.gdsdk.hideBanner();
            this.closePopup();
        }, e.prototype.onChooseZone = function() {
            h.default.getInstance().save(), this.closePopup(), new c.default(this.game, 0, o.default.Name);
        }, e.prototype.onGarage = function() {
            h.default.getInstance().save(), this.closePopup(), new c.default(this.game, 0, g.default.Name);
        }, e.prototype.parseStaticGraphic = function(t, e) {
            var i = null;
            i = this.game.add.image(t[e].x, t[e].y, a.default.Cars, t[e].g + "0000"), 
            i.angle = t[e].r, -1 !== e.indexOf("base") ? i.anchor.set(m.AssetsList.FRAMES_ANCHORX[0], m.AssetsList.FRAMES_ANCHORY[0]) : -1 !== e.indexOf("suspend") ? -1 !== e.indexOf("front") ? i.anchor.set(.8, -1 !== t[e].g.indexOf("1") ? .2 : .5) : i.anchor.set(0, .5) : i.anchor.set(.5), 
            this.bike.addChild(i);
        }, e.prototype.setPauseViewCar = function(t) {
            null !== this.bike ? (this.bike.destroy(), this.bike = this.game.add.group(t)) : this.bike = this.game.add.group(t);
            var e = d.CarsData.geomObj.bike11, i = "Wheel0";
            this.parseStaticGraphic(e, i), i = "Wheel1", this.parseStaticGraphic(e, i), 
            i = "suspend_back", this.parseStaticGraphic(e, i), i = "base", this.parseStaticGraphic(e, i), 
            i = "driver_corpse", this.parseStaticGraphic(e, i), i = "driver_hip", 
            this.parseStaticGraphic(e, i), i = "driver_shin", this.parseStaticGraphic(e, i), 
            i = "driver_arm", this.parseStaticGraphic(e, i), i = "driver_forearm", 
            this.parseStaticGraphic(e, i), i = "driver_head", this.parseStaticGraphic(e, i), 
            i = "suspend_front", this.parseStaticGraphic(e, i), this.bike.x = 0, 
            this.bike.y = 10;
        }, e.prototype.update = function() {
            if (this.isFirstUpdate) return this.isFirstUpdate = !1, this.timeAcc = 0, 
            void (this.prevTimeMS = Date.now());
            if (!e.isAdsPause) for (t.prototype.update.call(this), this.currTimeMS = Date.now(), 
            this.deltaTime = (this.currTimeMS - this.prevTimeMS) / 1e3, this.deltaTime > e.MAX_FRAME_TIME && (this.deltaTime = e.MAX_FRAME_TIME), 
            this.prevTimeMS = this.currTimeMS, this.timeAcc += this.deltaTime; this.timeAcc >= e.DESIRED_FRAME_TIME; ) this.updateGameController(e.DESIRED_FRAME_TIME), 
            this.timeAcc -= e.DESIRED_FRAME_TIME;
        }, e.prototype.resize = function() {
            t.prototype.resize.call(this);
            var e = 1;
            this.game.width / this.game.height >= n.Constants.WIDTH / n.Constants.HEIGHT ? (e = this.game.width / n.Constants.WIDTH, 
            e = e > 1 ? 1 : e) : (e = this.game.height / n.Constants.HEIGHT, e = e > 1 ? 1 : e), 
            y.default.instance.resize(e), this.resizePopup(e);
        }, e.prototype.shutdown = function() {
            this.closePopup(), u.MaxGameCore.instance.release(), y.default.instance.release(), 
            t.prototype.shutdown.call(this);
        }, e.prototype.render = function() {
            null !== this.popup && dragonBones.PhaserFactory.factory.dragonBones.advanceTime(-1), 
            t.prototype.render.call(this);
        }, e.prototype.initData = function() {
            this.isFirstUpdate = !0;
        }, e.prototype.updateGameController = function(t) {
            u.MaxGameCore.instance.update(t), y.default.instance.setTimer();
        }, e.Name = "gameplay", e.pause = !1, e.MAX_FRAME_TIME = .1, e.DESIRED_FRAME_TIME = 1 / 30, 
        e.isAdsPause = !1, e.loadedLevel = !1, e.currCar = -1, e.dbInited = !1, 
        e;
    }(Phaser.State);
    e.default = _;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {}
        return t.VERSION = "1.2.4g", t.GAME_SCALE = 1, t.CALCULATED_WIDTH = 0, t.CALCULATED_HEIGHT = 0, 
        t.WIDTH = 720, t.HEIGHT = 480, t.LANDSCAPE_LOCKED = !0, t.PORTRAIT_LOCKED = !1, 
        t.GAME_DISTRIBUTION_LOCAL_ID = "5b0abd4c0faa4f5eb190a9a16d5a1b4c", t.STORAGE_KEY = "mx3msf2", 
        t.styleMoney = {
            font: "25px Impact",
            fill: "#DDD9D7"
        }, t.styleBestTime = {
            font: "14px Impact",
            fill: "#FFFFFF"
        }, t.styleTime = {
            font: "15px Impact",
            fill: "#DDD9D7"
        }, t.styleTimer = {
            font: "20px Impact",
            fill: "#DDD9D7"
        }, t.styleHelp = {
            font: "20px Impact",
            fill: "#FFFFFF"
        }, t.stylePlay = {
            font: "80px CfCrackBold",
            fill: "#FF8F00"
        }, t.styleTrick = {
            font: "30px CfCrackBold",
            fill: "#FF8F00"
        }, t.stylePlace = {
            font: "24px CfCrackBold",
            fill: "#97F337"
        }, t.styleMSGUI = {
            font: "10px Impact",
            fill: "#FFFFFF"
        }, t.styleGarage = {
            font: "80px CfCrackBold",
            fill: "#FF8F00"
        }, t.styleGarage2 = {
            font: "33px CfCrackBold",
            fill: "#FFFFFF"
        }, t.styleGarage3 = {
            font: "50px CfCrackBold",
            fill: "#FFFFFF"
        }, t.stylePopBtn = {
            font: "30px CfCrackBold",
            fill: "#2C374E"
        }, t.stylePopBtn2 = {
            font: "25px CfCrackBold",
            fill: "#2C374E"
        }, t.styleChooseLevel = {
            font: "36px CfCrackBold",
            fill: "#FFFFFF"
        }, t.stylePause = {
            font: "40px CfCrackBold",
            fill: "#FFFFFF"
        }, t.styleFinish = {
            font: "30px CfCrackBold",
            fill: "#FF8F00"
        }, t.styleFinish1 = {
            font: "20px CfCrackBold",
            fill: "#FFFFFF"
        }, t.styleCredits0 = {
            font: "30px CfCrackBold",
            fill: "#FFFFFF"
        }, t.styleCreditsOK = {
            font: "50px CfCrackBold",
            fill: "#FF8F00"
        }, t.styleCredits1 = {
            font: "18px Impact",
            fill: "#FFFFFF"
        }, t.styleCredits2 = {
            font: "14px Impact",
            fill: "#FFFFFF"
        }, t.styleVersion = {
            font: 15 * t.GAME_SCALE + "px Impact",
            fill: "#FFFFFF"
        }, t;
    }();
    e.default = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {}
        return t.Garage = "garage", t.Cars = "cars_game", t.Theme = "theme", t.preloadList = [ t.Cars ], 
        t.list = [ t.Garage, t.Cars ], t.fullList = [ t.Theme ], t;
    }();
    e.default = s;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(14), o = i(21), a = i(20), r = i(23), h = i(28), l = i(8), c = i(25), u = i(15), d = i(40), p = i(16), f = i(34), y = i(45), g = i(0), m = i(3), v = i(48), b = i(19), x = i(17), _ = i(24), w = function(t) {
        function e() {
            var i = t.call(this) || this;
            return i.name = e.Name, i.changeBike = null, i.priceTxt = null, i.priceTxtY = 0, 
            i.plusStarBtnY = 0, i.priceTxtAnim = !1, i.btnLeft = null, i.btnRight = null, 
            i.bike = null, i.parts2 = null, i.top_stars = null, i.stars = 0, i.popup = null, 
            i;
        }
        return s(e, t), e.prototype.init = function() {
            window.parent.gdsdk.hideBanner();
            this.game.world.removeAll(), this.parts2 = [], g.GraphicUtil.game = this.game, 
            l.default.getInstance().playMusic(c.default.MenuMusic);
        }, e.prototype.create = function() {
            t.prototype.create.call(this);
            var i = this.game.add.sprite(360, 240, o.default.Garage, "0popup_bg0000");
            i.anchor.set(.5), this.background = this.game.add.sprite(0, 0, o.default.Garage, "bg0000"), 
            this.background.addChild(i);
            var s = new n.default(this.game, "BIKE SHOP", a.default.styleGarage, null, null, o.default.Garage);
            s.setFrames("bg0000", "bg0000", "bg0000", "bg0000"), s.position.set(a.default.WIDTH / 2, 40), 
            this.background.addChild(s), this.stars = g.Inventory.instance.getTotalStars(), 
            this.top_stars = new n.default(this.game, this.stars + "", a.default.styleMoney, null, null, o.default.Garage), 
            this.top_stars.setFrames("w_star0000", "w_star0000", "w_star0000", "w_star0000"), 
            this.top_stars.position.set(a.default.WIDTH - 30, 30), this.top_stars.label.x = -30, 
            this.game.width - a.default.WIDTH > 0 && (this.top_stars.x += (this.game.width - a.default.WIDTH) / 2), 
            this.background.addChild(this.top_stars), s.label.stroke = "#000000", 
            s.label.strokeThickness = 4;
            var r = new x.default(this.game, 0, 2, "BIKE SHOP", a.default.stylePlay);
            r.anchor.set(.5), s.label.parent.addChildAt(r, 0), r.stroke = "#FFFFFF", 
            r.strokeThickness = 7, this.plusStarBtn = new n.default(this.game, "to unlock Bike", a.default.styleHelp, this.onRewardedDown, this, o.default.Garage), 
            this.plusStarBtn.label.setShadow(1, 1, "rgba(0,0,0,0.8)", 5), this.plusStarBtn.setFrames("orange_btn0000", "orange_btn0000", "orange_btn0000", "orange_btn0000"), 
            this.plusStarBtn.label.y += 4;
            var l = new x.default(this.game, 0, 2, "Watch video", a.default.styleHelp, 30, 30);
            l.anchor.set(.5), l.position.y = -20, l.setShadow(1, 1, "rgba(0,0,0,0.8)", 5), 
            this.plusStarBtn.addChild(l), this.plusStarBtn.position.set(a.default.WIDTH - .5 * this.plusStarBtn.width, a.default.HEIGHT - 10 - .5 * this.plusStarBtn.height), 
            this.game.width - a.default.WIDTH > 0 && (this.plusStarBtn.x += (this.game.width - a.default.WIDTH) / 2), 
            this.background.addChild(this.plusStarBtn), this.playBtn = new n.default(this.game, "", a.default.stylePopBtn2, p.default.prevState === h.default.Name ? this.onMenu : this.onPlayDown, this, o.default.Garage), 
            this.playBtn.setFrames("orange_btn0000", "orange_btn0000", "orange_btn0000", "orange_btn0000");
            var c = this.game.add.sprite(0, -7, o.default.Garage, "next_btn0000");
            c.anchor.set(.5), c.scale.set(-1, 1), this.playBtn.label.parent.addChild(c), 
            this.playBtn.x = 10 + this.playBtn.width / 2, this.playBtn.y = a.default.HEIGHT - 10 - this.playBtn.height / 2, 
            this.btnLeft = new n.default(this.game, "", a.default.styleGarage, this.onPrev, this, o.default.Garage), 
            this.btnLeft.setFrames("arrow_btn0000", "arrow_btn0000", "arrow_btn0001", "arrow_btn0000"), 
            this.btnRight = new n.default(this.game, "", a.default.styleGarage, this.onNext, this, o.default.Garage), 
            this.btnRight.setFrames("arrow_btn0000", "arrow_btn0000", "arrow_btn0001", "arrow_btn0000"), 
            this.btnRight.rotation = Phaser.Math.degToRad(180), this.btnLeft.x = 10 + this.playBtn.width / 2, 
            this.btnRight.x = a.default.WIDTH - 10 - this.playBtn.width / 2, this.btnLeft.y = a.default.HEIGHT / 2, 
            this.btnRight.y = a.default.HEIGHT / 2, this.game.width - a.default.WIDTH > 0 && (this.playBtn.x -= (this.game.width - a.default.WIDTH) / 2, 
            this.btnLeft.x -= (this.game.width - a.default.WIDTH) / 2, this.btnRight.x += (this.game.width - a.default.WIDTH) / 2), 
            e.currCar = e.carList.indexOf(g.Inventory.instance.skin), g.Inventory.instance.skin = e.carList[e.currCar], 
            f.GameData.carId = e.carList[e.currCar], !0 !== g.Inventory.instance.save.skin3 ? e.currCar = 1 : !0 !== g.Inventory.instance.save.skin5 && (e.currCar = 2), 
            this.setNewViewCar(), this.background.addChild(this.playBtn), this.background.addChild(this.btnLeft), 
            this.background.addChild(this.btnRight), new d.default(this.game, 0, null), 
            this.resize();
        }, e.prototype.onRewardedDown = function() {
            _.default.getInstance().displayRewarded(this.rewaredResult, this);
        }, e.prototype.rewaredResult = function(t) {
            if (t) {
                var i = e.carList[e.currCar];
                g.Inventory.instance.save["skin" + i] = !0, _.default.getInstance().dispatchHappy(.5), 
                this.saveCarId();
            }
        }, e.prototype.getPrice = function() {
            var t = e.priceList[e.currCar] + "";
            return "0" === t && (t = "FREE"), t;
        }, e.prototype.onPlayerChange = function() {
            5 === e.currCar ? this.btnRight.enable = !1 : this.btnRight.enable = !0, 
            0 === e.currCar ? this.btnLeft.enable = !1 : this.btnLeft.enable = !0;
        }, e.prototype.saveCarId = function() {
            var t = e.carList[e.currCar];
            if (!0 === g.Inventory.instance.save["skin" + t]) f.GameData.carId = t, 
            g.Inventory.instance.skin = t, this.setNewViewCar(), u.default.getInstance().save(); else if (g.Inventory.instance.getTotalStars() >= e.priceList[e.currCar]) f.GameData.carId = t, 
            g.Inventory.instance.skin = t, g.Inventory.instance.unlockSkin(t, t) && _.default.getInstance().dispatchHappy(.5), 
            this.setNewViewCar(), u.default.getInstance().save(); else if (!this.priceTxtAnim) {
                var i = void 0;
                i = this.game.add.tween(this.priceTxt), i.to({
                    y: this.priceTxtY - 15
                }, 150, Phaser.Easing.Bounce.InOut, !1, 0, 3, !0), i.onComplete.add(this.onPriceAnimComplete, this), 
                this.priceTxtAnim = !0, i.start();
            }
        }, e.prototype.onPriceAnimComplete = function() {
            this.priceTxtAnim = !1;
        }, e.prototype.onPlayDown = function() {
            new p.default(this.game, 0, r.default.Name);
        }, e.prototype.onMenu = function() {
            new p.default(this.game, 0, h.default.Name);
            window.parent.gdsdk.showBanner();
        }, e.prototype.onNext = function() {
            e.currCar < 5 && (e.currCar++, this.setNewViewCar());
        }, e.prototype.createBikePart = function(t) {
            var i = null, s = t.g;
            i = this.game.add.image(t.x, t.y, o.default.Cars, s + "0000"), i.angle = t.r;
            var n = e.carList[e.currCar] - 1;
            -1 !== s.indexOf("base") ? i.anchor.set(m.AssetsList.FRAMES_ANCHORX[n], m.AssetsList.FRAMES_ANCHORY[n]) : -1 !== s.indexOf("suspend") ? -1 !== s.indexOf("front") ? i.anchor.set(m.AssetsList.SUSPEND_FRONT_ANCHORX[n], m.AssetsList.SUSPEND_FRONT_ANCHORY[n]) : i.anchor.set(m.AssetsList.SUSPEND_BACK_ANCHORX[n], m.AssetsList.SUSPEND_BACK_ANCHORY[n]) : -1 !== s.indexOf("driver_") ? (s = s.substr(0, s.length - 1), 
            i.anchor.set(m.AssetsList.ARCHORS_X[s][n], m.AssetsList.ARCHORS_Y[s][n])) : i.anchor.set(.5), 
            this.bike.addChild(i);
        }, e.prototype.setNewViewCar = function() {
            var t = e.carList[e.currCar];
            null !== this.bike ? (this.bike.destroy(), this.bike = this.game.add.group()) : this.bike = this.game.add.group();
            for (var i = y.CarsData.geomObj["bike" + t], s = 0; s < i.length; s++) this.createBikePart(i[s]);
            this.bike.x = a.default.WIDTH / 2, this.bike.y = a.default.HEIGHT / 2, 
            this.background.addChild(this.bike), 4 === e.currCar && this.createFireParts(), 
            this.changeBike && this.changeBike.destroy();
            var r = "EQUIPPED", h = "orange_btn_big_green0000", l = e.carList[e.currCar];
            l !== g.Inventory.instance.skin && (r = "EQUIP IT", h = "orange_btn_big0000"), 
            this.plusStarBtn.visible = !1;
            var c = !0;
            if (!0 === g.Inventory.instance.save["skin" + l] || 1 !== l && (c = !1), 
            this.changeBike = new n.default(this.game, r, a.default.styleGarage2, this.saveCarId, this, o.default.Garage), 
            this.changeBike.x = a.default.WIDTH / 2, this.changeBike.y = a.default.HEIGHT - 50, 
            this.changeBike.setFrames(h, h, h, h), this.changeBike.label.setMaxSize(200, 40), 
            this.changeBike.label.y = -6, this.changeBike.label.setShadow(1, 1, "rgba(0,0,0,0.8)", 5), 
            this.priceTxt && this.priceTxt.destroy(), !c) {
                this.priceTxt = new n.default(this.game, "PRICE:", a.default.styleMoney, null, null, o.default.Garage), 
                this.priceTxt.setFrames("bg0000", "bg0000", "bg0000", "bg0000"), 
                this.priceTxt.label.y = -15;
                var u = new x.default(this.game, 0, 15, this.getPrice(), a.default.styleMoney);
                if ("FREE" === this.getPrice()) u.anchor.set(.5); else {
                    u.anchor.set(1.05, .5);
                    var d = this.game.add.sprite(0, 15, o.default.Garage, "w_star0000");
                    d.anchor.set(.15, .5), this.priceTxt.label.parent.addChild(d);
                }
                this.priceTxt.label.parent.addChild(u), this.priceTxt.x = this.changeBike.x, 
                this.priceTxt.y = this.changeBike.y - 70, this.priceTxtY = this.priceTxt.y, 
                this.plusStarBtnY = this.plusStarBtn.y, this.background.addChild(this.priceTxt);
            }
            this.background.addChild(this.changeBike), this.onPlayerChange();
        }, e.prototype.update = function() {
            t.prototype.update.call(this), this.emitFire(), this.stars != g.Inventory.instance.getTotalStars() && (this.stars = g.Inventory.instance.getTotalStars(), 
            this.top_stars.label.text = this.stars + "", this.rewardPopup());
        }, e.prototype.createFireParts = function() {
            for (var t = 0; t < g.FrameGraphic.PART_COUNT; t++) {
                var e = new v.FirePartClip(1.1);
                this.parts2[t] = e, this.bike.addChildAt(e, 0);
            }
            this.partPos2 = 0;
        }, e.prototype.emitFire = function() {
            if (4 === e.currCar) {
                this.parts2[this.partPos2].emit(10 * Math.random() - 7, 10 * Math.random() - 65), 
                this.partPos2++, this.partPos2 >= g.FrameGraphic.PART_COUNT && (this.partPos2 = 0);
                for (var t = 0; t < g.FrameGraphic.PART_COUNT; t++) this.parts2[t].update2(b.default.DESIRED_FRAME_TIME / 2);
            }
        }, e.prototype.onPrev = function() {
            0 !== e.currCar && (e.currCar--, this.setNewViewCar());
        }, e.prototype.shutdown = function() {
            this.background = null, this.changeBike = null, this.playBtn = null, 
            this.btnLeft = null, this.btnRight = null, this.parts2 = null, t.prototype.shutdown.call(this);
        }, e.prototype.resize = function() {
            t.prototype.resize.call(this);
            var e = 1;
            e = this.game.width / a.default.WIDTH, e = e > 1 ? 1 : e, this.background.scale.set(e), 
            this.background.x = (this.game.width - 720) / 2;
        }, e.prototype.rewardPopup = function() {
            null !== this.popup && this.disposePopup(), this.backgroundPopup();
            var t = this.game.add.sprite(0, 0, o.default.Garage, "0popup_bg0000");
            t.anchor.set(.5), this.popup.addChild(t);
            var e = null, i = null;
            e = this.game.add.sprite(0, 3, o.default.Garage, "bg0000"), e.anchor.set(.5), 
            e.scale.set(1, 1.4), this.popup.getChildAt(1).addChild(e), i = new n.default(this.game, "Congratulations! \n You earned 10 stars", a.default.styleMoney, null, this, o.default.Garage), 
            i.y = -40, i.label.stroke = "#000000", i.label.strokeThickness = 2, 
            i.label.align = "center";
            var s = this.game.add.group();
            this.popup.getChildAt(1).addChild(s), i.setFrames("bg0000", "bg0000", "bg0000", "bg0000"), 
            this.popup.getChildAt(1).addChild(i);
            var r = new n.default(this.game, "OK", a.default.styleGarage3, this.rewardOk, this, o.default.Garage);
            r.label.y -= 8, r.label.setShadow(1, 1, "rgba(0,0,0,0.8)", 5), r.x = 0, 
            r.y = 100, r.setFrames("orange_btn0000", "orange_btn0000", "orange_btn0000", "orange_btn0000"), 
            r.scale.set(.8), this.popup.getChildAt(1).addChild(r), this.resizePopup(1);
        }, e.prototype.resizePopup = function(t) {
            if (null !== this.popup) {
                var e = this.popup.removeChildAt(0);
                e.width = this.game.width, e.height = this.game.height, this.popup.x = this.world.bounds.centerX, 
                this.popup.y = this.world.bounds.centerY, this.popup.addChildAt(e, 0);
            }
        }, e.prototype.rewardOk = function() {
            this.closePopup();
        }, e.prototype.closePopup = function() {
            this.disposePopup();
        }, e.prototype.disposePopup = function() {
            this.popup && this.popup.destroy(), this.popup = null;
        }, e.prototype.backgroundPopup = function() {
            this.popup = this.game.add.sprite(350, 250, o.default.Garage, "bg0000"), 
            this.popup.anchor.set(.5);
            var t = this.game.add.sprite(0, 0, o.default.Garage, "bg0000");
            t.width = this.game.width, t.height = this.game.height, t.inputEnabled = !0, 
            t.anchor.set(.5), this.popup.addChild(t);
        }, e.prevNameState = "garage", e.Name = "garage", e.pause = !1, e.currCar = 0, 
        e.carList = [ 1, 2, 3, 4, 5, 6 ], e.priceList = [ 0, 10, 20, 30, 40, 50 ], 
        e;
    }(Phaser.State);
    e.default = w;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(21), o = i(20), a = i(25), r = i(8), h = i(19), l = i(22), c = i(129), u = i(16), d = i(40), p = i(26), f = i(34), y = i(0), g = i(14), m = i(15), v = i(28), b = i(39), x = i(2), _ = function(t) {
        function e() {
            var i = t.call(this) || this;
            return i.name = e.Name, i.minMapX = 0, i.moveMapX = 360, i.innerNumner = -1, 
            i.scaling = 1, i.loader = null, i.waitForFile = !1, i;
        }
        return s(e, t), e.prototype.init = function() {
            window.parent.gdsdk.showBanner();
            this.game.world.removeAll(), this.innerNumner = -1, r.default.getInstance().playMusic(a.default.MenuMusic);
        }, e.prototype.create = function() {
            t.prototype.create.call(this), y.Inventory.instance.signalUnlock.removeAll(), 
            y.Inventory.instance.signalUnlock.addOnce(function() {
                new u.default(this.game, 0, e.Name);
            }, this), this.mapGroup = this.game.add.group(), b.default.isMapReady ? (this.mapReady = !0, 
            this.mapSprite = this.game.add.image(0, 0, x.Images.MapBg, null, this.mapGroup)) : (this.mapReady = !1, 
            this.mapSprite = this.game.add.image(0, 0, x.Images.MapBgXs, null, this.mapGroup), 
            this.mapSprite.width = 1448, this.mapSprite.height = 480), this.scaleGroup = this.game.add.group();
            var i;
            i = this.game.add.sprite(this.game.width, 0, n.default.Garage, "top_bg0000"), 
            i.x = i.width, i.scale.set(-1, 1);
            var s = new g.default(this.game, "", null, this.onBackDown, this, n.default.Garage);
            s.setFrames("shop_btn0000", "shop_btn0000", "shop_btn0000", "shop_btn0000"), 
            s.x = 45, s.y = 30, this.topLeftGroup = this.game.add.group(this.scaleGroup), 
            this.topLeftGroup.addChild(i), this.topLeftGroup.addChild(s), i = this.game.add.sprite(0, 0, n.default.Garage, "top_bg0000"), 
            i.x = -i.width, this.musicBtn = this.game.add.image(120, 25, n.default.Garage, "InGameMusicButton0000"), 
            this.musicBtn.inputEnabled = !0, this.musicBtn.events.onInputUp.add(this.toggleMusic, this), 
            this.musicBtn.anchor.set(.5), this.musicBtn.x = -35, this.topRightGroup = this.game.add.group(this.scaleGroup), 
            this.topRightGroup.addChild(i), this.topRightGroup.addChild(this.musicBtn);
            var a = new g.default(this.game, y.Inventory.instance.getTotalStars() + "", o.default.styleMoney, null, null, n.default.Garage);
            a.setFrames("w_star0000", "w_star0000", "w_star0000", "w_star0000"), 
            a.position.set(110, 30), a.label.x = 20, a.label.anchor.set(0, .5), 
            this.topLeftGroup.addChild(a), this.updateSoundButtons(), this.createButtons();
            var r = new g.default(this.game, "", o.default.stylePopBtn2, this.onMenu, this, n.default.Garage);
            r.setFrames("orange_btn0000", "orange_btn0000", "orange_btn0000", "orange_btn0000");
            var h = this.game.add.sprite(0, -7, n.default.Garage, "next_btn0000");
            h.anchor.set(.5), h.scale.set(-1, 1), r.scale.set(.7), r.label.parent.addChild(h), 
            r.y = o.default.HEIGHT - 5 - r.height / 2, this.game.width - o.default.WIDTH > 0 && (r.x -= (this.game.width - o.default.WIDTH) / 2), 
            this.backBtn = r, this.scaleGroup.addChild(r), r = new g.default(this.game, "", o.default.stylePopBtn2, this.onPlayNext, this, n.default.Garage), 
            r.setFrames("orange_btn0000", "orange_btn0000", "orange_btn0000", "orange_btn0000"), 
            h = this.game.add.sprite(0, -7, n.default.Garage, "next_btn0000"), h.anchor.set(.5), 
            r.scale.set(.7), r.label.parent.addChild(h), r.y = o.default.HEIGHT - 5 - r.height / 2, 
            this.game.width - o.default.WIDTH > 0 && (r.x += (this.game.width - o.default.WIDTH) / 2), 
            this.raceBtn = r, this.scaleGroup.addChild(r), this.leftBtn = new g.default(this.game, "", o.default.stylePopBtn2, this.onLeft, this, n.default.Garage), 
            this.leftBtn.setFrames("scroll_btn0000", "scroll_btn0000", "scroll_btn0000", "scroll_btn0000"), 
            this.leftBtn.y = .5 * o.default.HEIGHT, this.scaleGroup.addChild(this.leftBtn), 
            this.rightBtn = new g.default(this.game, "", o.default.stylePopBtn2, this.onRight, this, n.default.Garage), 
            this.rightBtn.setFrames("scroll_btn0000", "scroll_btn0000", "scroll_btn0000", "scroll_btn0000"), 
            this.rightBtn.scale.set(-1, 1), this.rightBtn.y = .5 * o.default.HEIGHT, 
            this.scaleGroup.addChild(this.rightBtn), new d.default(this.game, 0, null), 
            this.resize(), this.focusOnLastEnabled();
        }, e.prototype.update = function() {
            this.mapReady || b.default.isMapReady && (this.mapSprite.loadTexture(x.Images.MapBg), 
            this.mapSprite.scale.set(1), this.mapReady = !0), t.prototype.update.call(this);
        }, e.prototype.focusOnLastEnabled = function() {
            var t = this.lastEnabled.x * this.scaling, e = -t + .5 * this.game.width;
            e > 0 ? e = 0 : e < this.minMapX && (e = this.minMapX), this.mapGroup.x = e;
        }, e.prototype.onLeft = function() {
            if (this.mapGroup.x < 0) {
                var t = this.mapGroup.x + this.moveMapX;
                t > 0 && (t = 0);
                var e = this.game.add.tween(this.mapGroup);
                e.to({
                    x: t
                }, 250), e.start();
            }
        }, e.prototype.onRight = function() {
            if (this.mapGroup.x > this.minMapX) {
                var t = this.mapGroup.x - this.moveMapX;
                t < this.minMapX && (t = this.minMapX);
                var e = this.game.add.tween(this.mapGroup);
                e.to({
                    x: t
                }, 250), e.start();
            }
        }, e.prototype.onMenu = function() {
            new u.default(this.game, 0, v.default.Name);
        }, e.prototype.createButtons = function() {
            for (var t = 0; t < y.RacesData.MAP_COUNT; t++) {
                var e = y.CarsData.geomObj["point" + t], i = e.x, s = e.y;
                this.createButton(t, i, s, 0);
            }
            this.lastEnabled.label.addColor("#FF8F00", 0);
        }, e.prototype.createButton = function(t, e, i, s) {
            void 0 === t && (t = 0);
            var o = t, a = new c.default(this.game, o + ""), r = "LeveMapItemLocked", h = r + "0000";
            a.btn.setFrames(h, h, h, h), a.x = e, a.y = i, a.label.visible = !1, 
            o + 1 < 10 ? a.label.setText("0" + (o + 1)) : a.label.setText(o + 1 + "");
            var l = 1, u = void 0;
            void 0 !== (u = y.Inventory.instance.save[y.Inventory.RACE_PREFIX + (o + 1).toString() + y.Inventory.RACE_RESULT]) && (l = Number(u) + 2, 
            a.label.visible = !0);
            var d = this.game.add.sprite(0, 0, n.default.Garage, r + "000" + l);
            d.anchor.set(.5), this.mapGroup.addChild(a), a.btn.parent.addChild(d), 
            a.label.visible ? (a.signalSelect.addOnce(this.onPlayDown, this), this.lastEnabled = a) : a.enable = !1;
        }, e.prototype.onPlayNext = function() {
            this.onPlayDown(this.lastEnabled);
        }, e.prototype.onPlayDown = function(t) {
            r.default.getInstance().play(a.default.Click);
            var e = Number(t.getID());
            this.innerNumner < 0 && this.startLevel(e);
        }, e.prototype.startLevel = function(t) {
            this.innerNumner = t, e.LevelNum = t, e.CurrentLevel = p.default.levelsList[t], 
            this.waitForFile = !1, this.game.cache.checkJSONKey(e.CurrentLevel) ? f.GameData.currentLevel = this.game.cache.getJSON(e.CurrentLevel) : (f.GameData.currentLevel = null, 
            this.loader = new Phaser.Loader(this.game), this.loader.onFileComplete.add(this.fileLevelComplete, this), 
            this.loader.json(e.CurrentLevel, "assets/levels/" + e.CurrentLevel + ".json"), 
            this.loader.start()), f.GameData.raceId = t + 1, this.fadeToGameplay();
        }, e.prototype.fileLevelComplete = function(t, i, s, n, o) {
            i === e.CurrentLevel && (f.GameData.currentLevel = this.game.cache.getJSON(e.CurrentLevel), 
            this.loader.onFileComplete.remove(this.fileLevelComplete, this), this.loader = null, 
            this.waitForFile && this.fadeToGameplay());
        }, e.prototype.fadeToGameplay = function() {
            b.default.isSfxReady ? null !== f.GameData.currentLevel ? (y.GraphicUtil.currentTheme = f.GameData.currentLevel.settings.theme, 
            new u.default(this.game, 0, h.default.Name)) : (new u.default(this.game, 0, null), 
            this.waitForFile = !0) : (new u.default(this.game, 0, null), b.default.sfxReady.add(this.assetsReady, this));
        }, e.prototype.assetsReady = function() {
            b.default.sfxReady.remove(this.assetsReady, this), this.fadeToGameplay();
        }, e.prototype.onBackDown = function() {
            r.default.getInstance().play(a.default.Click), this.game.state.start(l.default.Name);
        }, e.prototype.toggleMusic = function() {
            m.default.getInstance().music ? r.default.getInstance().toggleMusic() : m.default.getInstance().sfx ? r.default.getInstance().toggleSfx() : (r.default.getInstance().toggleSfx(), 
            r.default.getInstance().toggleMusic()), this.updateSoundButtons(), r.default.getInstance().play(a.default.Click);
        }, e.prototype.updateSoundButtons = function() {
            var t = m.default.getInstance().music ? 0 : 1;
            t += m.default.getInstance().sfx ? 0 : 1, this.musicBtn.loadTexture(n.default.Garage, "InGameMusicButton000" + t);
        }, e.prototype.shutdown = function() {
            null !== this.loader && (this.loader.onFileComplete.remove(this.fileLevelComplete, this), 
            this.loader = null), this.musicBtn = null, this.lastEnabled = null, 
            this.scaleGroup = null, t.prototype.shutdown.call(this);
        }, e.prototype.resize = function() {
            var t = 1;
            t = this.game.width / o.default.WIDTH, t = t > 1 ? 1 : t, this.scaling = t, 
            this.mapGroup.scale.set(t), this.minMapX = this.game.width - this.mapGroup.width, 
            this.moveMapX = .5 * this.game.width, this.mapGroup.x < this.minMapX && (this.mapGroup.x = this.minMapX), 
            this.scaleGroup.scale.set(t), this.backBtn.x = .5 * this.backBtn.width, 
            this.raceBtn.x = this.game.width / t - .5 * this.raceBtn.width, this.leftBtn.x = .5 * this.leftBtn.width + 4, 
            this.rightBtn.x = this.game.width / t + .5 * this.rightBtn.width - 4, 
            this.topRightGroup.x = this.game.width / t;
        }, e.Name = "choose_zone", e.pause = !1, e.CurrentLevel = "", e.LevelNum = 0, 
        e;
    }(Phaser.State);
    e.default = _;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0, i(10);
    var s = function() {
        function t() {
            this.inited = !1, this.adRequested = !1, this.rewardedSignal = new Phaser.Signal(), 
            this.isInterstitialDisplayed = !1, this._callback = null, this._context = null;
        }
        return t.prototype.init = function(t) {
            this.inited || (this.game = t, "undefined" != typeof gdsdk && "undefined" !== gdsdk.showAd && (this.sdk = gdsdk, 
            this.inited = !0));
        }, t.prototype.dispatchStart = function() {}, t.prototype.dispatchStop = function() {}, 
        t.prototype.dispatchHappy = function(t) {}, t.prototype.displayInterstitial = function() {
            this.sdk.showAd();
        }, t.prototype.displayRewarded = function(t, e) {}, t.getInstance = function() {
            return t.instance || (t.instance = new t()), this.instance;
        }, t;
    }();
    e.default = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {}
        return t.FlySound = function() {
            return Math.random() > .6 ? t.Fly1 : Math.random() > .3 ? t.Fly2 : t.Fly3;
        }, t.FlipSound = function() {
            return "flip_0" + (Math.round(5 * Math.random()) + 1);
        }, t.DieSound = function() {
            return "dead_0" + (Math.round(5 * Math.random()) + 1);
        }, t.startSound = function() {
            return "accel0" + (Math.round(3 * Math.random()) + 1);
        }, t.MenuMusic = "menu_track_1", t.GameMusic = "game_track", t.Click = "button", 
        t.Landing = "landing", t.DriverSpikes = "driver_spikes", t.SavePoint = "safepoint", 
        t.Stones = "stones", t.Explode1 = "explode1", t.Explode2 = "explode2", t.Barrel1 = "barrel_hit0", 
        t.Barrel2 = "barrel_hit1", t.Engine1 = "motor", t.EngineFon = "eng_loop", 
        t.Fly1 = "fly_01", t.Fly2 = "fly_02", t.Fly3 = "fly_03", t.Flip1 = "flip_01", 
        t.Flip2 = "flip_02", t.Flip3 = "flip_03", t.Flip4 = "flip_04", t.Flip5 = "flip_05", 
        t.Flip6 = "flip_06", t.Dead1 = "dead_01", t.Dead2 = "dead_02", t.Dead3 = "dead_03", 
        t.Dead4 = "dead_04", t.Dead5 = "dead_05", t.Dead6 = "dead_06", t.Start = "engine_start", 
        t.Finish = "engine_finish", t.Start1 = "accel01", t.Start2 = "accel02", 
        t.Start3 = "accel03", t.Start4 = "accel04", t.Wood = "wood_hit0", t.Wendy = "wendy", 
        t.Boost = "boost", t.GlassCrash = "glass_crash", t.preloadList = [], t.list = [], 
        t.tracksList = [ t.MenuMusic, t.GameMusic ], t.fullList = [ t.Engine1, t.EngineFon, t.Explode1, t.Explode2, t.Barrel1, t.Barrel2, t.Wood, t.Wendy, t.Boost, t.GlassCrash, t.Stones, t.SavePoint, t.DriverSpikes, t.Landing, t.Fly1, t.Fly2, t.Fly3, t.Flip1, t.Flip2, t.Flip3, t.Flip4, t.Flip5, t.Flip6, t.Dead1, t.Dead2, t.Dead3, t.Dead4, t.Dead5, t.Dead6, t.Finish, t.Start, t.Start1, t.Start2, t.Start3, t.Start4, t.Click ], 
        t;
    }();
    e.default = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {}
        return t.Level001 = "map1", t.Level002 = "map2", t.Level003 = "map3", t.Level004 = "map4", 
        t.Level005 = "map5", t.Level006 = "map6", t.Level007 = "map7", t.Level008 = "map8", 
        t.Level009 = "map9", t.Level010 = "map10", t.Level011 = "map11", t.Level012 = "map12", 
        t.Level013 = "map13", t.Level014 = "map14", t.Level015 = "map15", t.Level016 = "map16", 
        t.Level017 = "map17", t.Level018 = "map18", t.Level019 = "map19", t.Level020 = "map20", 
        t.Level021 = "map21", t.Level022 = "map22", t.Level023 = "map23", t.Level024 = "map24", 
        t.Level025 = "map25", t.Level026 = "map26", t.Level027 = "map27", t.Level028 = "map28", 
        t.Level029 = "map29", t.Level030 = "map30", t.Level031 = "map31", t.Level032 = "map32", 
        t.Level033 = "map33", t.Level034 = "map34", t.Level035 = "map35", t.Level036 = "map36", 
        t.Level037 = "map37", t.Level038 = "map38", t.Level039 = "map39", t.Level040 = "map40", 
        t.Level041 = "map41", t.Level042 = "map42", t.Level043 = "map43", t.Level044 = "map44", 
        t.Level045 = "map45", t.Level046 = "map46", t.Level047 = "map47", t.Level048 = "map48", 
        t.Level049 = "map49", t.Level050 = "map50", t.Car001 = "1", t.Bike = "bike", 
        t.DBBike = "bikes_skeleton", t.DBBike_Texture = "bikes_texture", t.DBMenu = "menu_skeleton", 
        t.DBMenu_Texture = "menu_texture", t.Objects = "objects", t.preloadList = [], 
        t.list = [ t.Objects, t.DBMenu, t.DBMenu_Texture, t.Car001 ], t.fullList = [ t.DBBike, t.DBBike_Texture, t.Bike ], 
        t.levelsList = [ t.Level001, t.Level002, t.Level003, t.Level004, t.Level005, t.Level006, t.Level007, t.Level008, t.Level009, t.Level010, t.Level011, t.Level012, t.Level013, t.Level014, t.Level015, t.Level016, t.Level017, t.Level018, t.Level019, t.Level020, t.Level021, t.Level022, t.Level023, t.Level024, t.Level025, t.Level026, t.Level027, t.Level028, t.Level029, t.Level030, t.Level031, t.Level032, t.Level033, t.Level034, t.Level035, t.Level036, t.Level037, t.Level038, t.Level039, t.Level040, t.Level041, t.Level042, t.Level043, t.Level044, t.Level045, t.Level046, t.Level047, t.Level048, t.Level049, t.Level050 ], 
        t;
    }();
    e.default = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {
            this.brandInstances = {}, this.brandDomains = [], this.brandInstances[t.YEP10] = "http://yep10.com/", 
            this.brandInstances[t.Google] = "https://play.google.com/store/apps/details?id=air.com.aceviral.motox3m", 
            this.brandInstances[t.Apple] = "https://itunes.apple.com/us/app/moto-x3m-free/id1085088518";
        }
        return t.getInstance = function() {
            return null === t.instance && (t.instance = new t()), t.instance;
        }, t.prototype.checkDomain = function(t) {
            for (var e = 0; e < this.brandDomains.length; e++) {
                var i = this.brandDomains[e];
                if (-1 !== t.indexOf(i)) return !0;
            }
            return !1;
        }, t.prototype.getUrlLock = function() {
            return null !== t.Current ? this.brandInstances[t.Current] : "";
        }, t.prototype.getUrl = function(t) {
            return this.brandInstances[t];
        }, t.instance = null, t.YEP10 = "yep10", t.Current = t.YEP10, t.Google = "google", 
        t.Apple = "itunes", t;
    }();
    e.default = s;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0, i(13), i(10);
    var n = i(8), o = i(15), a = i(130), r = i(2), h = i(14), l = i(40), c = i(16), u = i(12), d = i(0), p = i(17), f = i(23), y = i(26), g = i(22), m = i(30), v = i(27), b = i(39), x = i(24), _ = function(t) {
        function e() {
            var i = t.call(this) || this;
            return i.name = e.Name, i.popup = null, i.popup_btn = null, i.google_btn = null, 
            i.apple_btn = null, i._armatureDisplay = null, i;
        }
        return s(e, t), e.initDragonBones = function(t) {
            if (!e.dbInited) {
                dragonBones.PhaserFactory.init(t);
                var i = t.cache.getJSON(y.default.DBMenu), s = t.cache.getJSON(y.default.DBMenu_Texture), n = t.cache.getImage(m.default.DBMenu, !0).base;
                dragonBones.PhaserFactory.factory.parseDragonBonesData(i), dragonBones.PhaserFactory.factory.parseTextureAtlasData(s, n), 
                e.dbInited = !0;
            }
        }, e.prototype.init = function() {
            this.game.world.removeAll(), dragonBones.PhaserFactory.init(this.game), 
            u.default.DISPLAY_W = Phaser.Math.max(this.game.width, this.game.height), 
            u.default.DISPLAY_H = Phaser.Math.min(this.game.width, this.game.height), 
            x.default.getInstance().init(this.game);
        }, e.prototype.create = function() {
            t.prototype.create.call(this), d.Inventory.instance.signalUnlock.removeAll(), 
            d.Inventory.instance.signalUnlock.addOnce(function() {
                new c.default(this.game, 0, f.default.Name);
            }, this), this.background = this.game.add.graphics(0, 0), this.background.beginFill(0, 1), 
            this.background.drawRect(0, 0, 720, 480), this.background.endFill(), 
            this.background3 = this.game.add.sprite(0, 0, r.Atlases.Garage, "bg0000"), 
            this.background4 = this.game.add.sprite(0, 0, r.Atlases.Garage, "bg0000"), 
            e.initDragonBones(this.game), this._armatureDisplay = dragonBones.PhaserFactory.factory.buildArmatureDisplay("biker_anim"), 
            this._armatureDisplay.x = 0, this._armatureDisplay.y = 360, this._armatureDisplay.animation.play("biker menu animation", -1), 
            this.background.addChild(this._armatureDisplay);
            var i = {
                font: "bold 20px Djvu",
                fill: "#FFFFFF"
            };
            this.bgTop = this.game.add.image(0, 0, r.Atlases.Garage, "top_bg0000"), 
            this.bgTop.scale.set(1.5, 1), this.playBtn = new h.default(this.game, "Play", r.Constants.stylePlay, this.startGame, this, r.Atlases.Garage), 
            this.playBtn.setFrames("play_btn0000", "play_btn0000", "play_btn0000", "play_btn0000"), 
            this.playBtn.x = 500, this.playBtn.y = 200, this.playBtn.label.x = 130, 
            this.playBtn.label.stroke = "#000000", this.playBtn.label.strokeThickness = 5;
            var s = new p.default(this.game, 130, 2, "Play", r.Constants.stylePlay);
            s.anchor.set(.5), this.playBtn.label.parent.addChildAt(s, 0);
            var n = this.game.add.image(100, 0, r.Atlases.Garage, "black0000");
            n.alpha = 0, n.width = 280, n.height = 100, n.anchor.set(.5), n.inputEnabled = !0, 
            n.input.useHandCursor = !0, n.events.onInputDown.addOnce(this.startGame, this), 
            this.playBtn.label.parent.addChild(n), s.stroke = "#FFFFFF", s.strokeThickness = 10, 
            this.background4.addChild(this.playBtn), this.moregames = new h.default(this.game, "Reset", i, this.resetGame, this, r.Atlases.Garage), 
            this.moregames.setFrames("play_btn0000", "play_btn0000", "play_btn0000", "play_btn0000"), 
            this.moregames.x = 620, this.moregames.y = 400, this.background4.addChild(this.moregames), 
            this.moregames.visible = !1;
            var u = new a.default(this.game, 0, 0, " ", i, this.onCredits, this, 10, 10, r.Atlases.Garage);
            u.setFrames("btn_credits0000", "btn_credits0000", "btn_credits0000", "btn_credits0000"), 
            u.alignIn(this.world.bounds, Phaser.TOP_LEFT, -1, -1), u.visible = false, this.world.addChild(u),
            this.logo = this.game.add.image(200, 100, "0logo0000"),
            this.logo.anchor.set(.5), this.logo.angle = 90, this.garageBtn = new h.default(this.game, "", null, this.onGarage, this, r.Atlases.Garage), 
            this.garageBtn.setFrames("shop_btn0000", "shop_btn0000", "shop_btn0000", "shop_btn0000"), 
            this.garageBtn.x = this.game.width - 140, this.garageBtn.y = 30, this.world.addChild(this.garageBtn), 
            this.musicBtn = this.game.add.image(this.game.width - 40, 25, r.Atlases.Garage, "InGameMusicButton0000"), 
            this.musicBtn.inputEnabled = !1, this.musicBtn.events.onInputUp.add(this.toggleMusic, this), 
            this.musicBtn.anchor.set(.5), this.playBtn.visible = !1, this.blackRightBG = this.game.add.sprite(900, r.Constants.HEIGHT / 2, r.Atlases.Garage, "0popup_bg0000"), 
            this.blackRightBG.anchor.set(.5), this.blackRightBG.angle = 90, this.background3.addChild(this.blackRightBG);
            var y = this.game.add.sprite(0, -r.Constants.HEIGHT / 2, r.Atlases.Garage, "0popup_bg0000");
            y.anchor.set(.5), this.blackRightBG.addChild(y), y = this.game.add.sprite(0, 0, r.Atlases.Garage, "0popup_bg0000"), 
            y.anchor.set(.5), this.blackRightBG.addChild(y), this.textVersion = new p.default(this.game, 680, 470, " " + r.Constants.VERSION, r.Constants.styleVersion), 
            this.background3.addChild(this.textVersion), this.google_btn = new h.default(this.game, "", i, this.onGoogle, this, r.Atlases.Garage), 
            this.google_btn.setFrames("google_btn0000", "google_btn0000", "google_btn0000", "google_btn0000"), 
            this.google_btn.x = 110, this.google_btn.y = 380, this.background.addChild(this.google_btn), 
            this.apple_btn = new h.default(this.game, "", i, this.onApple, this, r.Atlases.Garage), 
            this.apple_btn.setFrames("apple_btn0000", "apple_btn0000", "apple_btn0000", "apple_btn0000"), 
            this.apple_btn.x = 110, this.apple_btn.y = 445, this.background.addChild(this.apple_btn), 
            o.default.getInstance(this.game, this.onLoadSave, this), new l.default(this.game, 0, null), 
            this.resize(), b.default.getInstance().init(this.game);
        }, e.prototype.onLoadSave = function() {
            n.default.getInstance(this.game).playMusic(r.Sounds.MenuMusic), this.musicBtn.inputEnabled = !0, 
            this.updateSoundButtons(), this.playBtn.visible = !0;
        }, e.prototype.onGoogle = function() {
            // window.open(v.default.getInstance().getUrl(v.default.Google), "_blank");
        }, e.prototype.onApple = function() {
            // window.open(v.default.getInstance().getUrl(v.default.Apple), "_blank");
        }, e.prototype.initGame = function() {
            null === d.GameData.currentCar && (d.GameData.currentCar = this.game.cache.getJSON(y.default.Car001), 
            d.CarsData.geomObj = this.game.cache.getJSON(y.default.Objects), this.setCar(d.GameData.currentCar));
        }, e.prototype.startGame = function() {
            window.parent.gdsdk.showAd();
            n.default.getInstance().play(r.Sounds.Click),
            this.startGameplay();
        }, e.prototype.startGameplay = function() {
            this.initGame(), new c.default(this.game, 0, f.default.Name);
        }, e.prototype.onGarage = function() {
            n.default.getInstance().play(r.Sounds.Click), this.initGame(), new c.default(this.game, 0, g.default.Name);
        }, e.prototype.setCar = function(t) {
            d.CarsData.params = new d.CarParams(), d.CarsData.params.setData(t), 
            g.default.currCar = g.default.carList.indexOf(d.Inventory.instance.skin), 
            d.CarsData.params.skinId = g.default.carList[g.default.currCar];
        }, e.prototype.resetGame = function() {
            d.Inventory.instance.reset(), o.default.getInstance().save();
        }, e.unlockGame = function() {
            d.Inventory.instance.unlockAll(), o.default.getInstance().save();
        }, e.prototype.toggleMusic = function() {
            o.default.getInstance().music ? n.default.getInstance().toggleMusic() : o.default.getInstance().sfx ? n.default.getInstance().toggleSfx() : (n.default.getInstance().toggleSfx(), 
            n.default.getInstance().toggleMusic()), this.updateSoundButtons(), n.default.getInstance().play(r.Sounds.Click);
        }, e.prototype.updateSoundButtons = function() {
            var t = o.default.getInstance().music ? 0 : 1;
            t += o.default.getInstance().sfx ? 0 : 1, this.musicBtn.loadTexture(r.Atlases.Garage, "InGameMusicButton000" + t);
        }, e.prototype.onCredits = function() {
            this.createPopup();
            for (var t = 23, e, i = [ " ", " ", " ", " ", " ", "CEO: Konstantin Matrunchik", "Coding: Dmitry Borozenets", "Art: Andrey Zdyschuk", "Game Design: Vasiliy Kachor", "Menu song: skyler182.newgrounds.com", "Ported by iriysoft.com" ], s = 0; s < i.length; s++) e = new h.default(this.game, i[s], i.length - 2 <= s ? r.Constants.styleCredits2 : r.Constants.styleCredits1, null, this, r.Atlases.Garage), 
            e.y = 23 * s - 75, e.setFrames("bg0000", "bg0000", "bg0000", "bg0000"), 
            e.btn.inputEnabled = !1, this.popup.getChildAt(1).addChild(e);
            this.popup_btn = new h.default(this.game, "OK", r.Constants.styleCreditsOK, this.disposePopup, this, r.Atlases.Garage), 
            this.popup_btn.setFrames("orange_btn0000", "orange_btn0000", "orange_btn0000", "orange_btn0000"), 
            this.popup_btn.y = 200, this.popup_btn.btn.alpha = 0, this.popup_btn.label.y = 0, 
            this.popup_btn.label.stroke = "#000000", this.popup_btn.label.strokeThickness = 5;
            var n = new p.default(this.game, 0, 0, "OK", r.Constants.styleCreditsOK);
            n.anchor.set(.5), this.popup_btn.label.parent.addChildAt(n, 0), n.stroke = "#FFFFFF", 
            n.strokeThickness = 10;
            var o = this.game.add.image(0, -130, r.Atlases.Garage, "logo_mad0000");
            o.anchor.set(.5), o.scale.set(.5), o.inputEnabled = !0, o.input.useHandCursor = !0, 
            o.events.onInputDown.add(this.onLogo, this), this.popup.getChildAt(1).addChild(o);
            var a = this.game.add.image(70, 0, r.Atlases.Garage, "fb_icon0000");
            a.anchor.set(.5), a.inputEnabled = !0, a.input.useHandCursor = !0, a.events.onInputDown.add(this.onFB, this), 
            this.popup.getChildAt(1).addChild(a);
            var l = this.game.add.image(-70, 0, r.Atlases.Garage, "tw_icon0000");
            l.anchor.set(.5), l.inputEnabled = !0, l.input.useHandCursor = !0, l.events.onInputDown.add(this.onTW, this), 
            this.popup.getChildAt(1).addChild(l), this.resizePopup(1);
        }, e.prototype.onLogo = function() {
            window.open("http://madpuffers.com/", "_blank");
        }, e.prototype.onFB = function() {
            window.open("https://www.facebook.com/madpuffers", "_blank");
        }, e.prototype.onTW = function() {
            window.open("https://twitter.com/MadPuffers", "_blank");
        }, e.prototype.disposePopup = function() {
            this.popup.destroy(), this.popup = null, this.popup_btn.destroy(), this.popup_btn = null;
        }, e.prototype.backgroundPopup = function() {
            this.popup = this.game.add.sprite(350, 250, r.Atlases.Garage, "bg0000"), 
            this.popup.anchor.set(.5);
            var t = this.game.add.sprite(0, 0, r.Atlases.Garage, "black0000");
            t.width = this.game.width + 500, t.height = this.game.height + 500, 
            t.inputEnabled = !0, t.anchor.set(.5), this.popup.addChild(t);
        }, e.prototype.createPopup = function() {
            null !== this.popup && this.disposePopup(), this.backgroundPopup();
            var t = this.game.add.sprite(0, 0, r.Atlases.Garage, "0popup_bg0000");
            t.anchor.set(.5), this.popup.addChild(t);
        }, e.prototype.resizePopup = function(t) {
            if (null !== this.popup) {
                var e = this.popup.removeChildAt(0);
                e.width = this.game.width + 500, e.height = this.game.height + 500, 
                this.popup.x = this.world.bounds.centerX, this.popup.y = this.world.bounds.centerY, 
                this.popup.addChildAt(e, 0), this.popup_btn.x = this.world.bounds.centerX, 
                this.popup_btn.y = this.world.bounds.centerY + 200;
            }
        }, e.prototype.render = function() {
            dragonBones.PhaserFactory.factory.dragonBones.advanceTime(-1), t.prototype.render.call(this);
        }, e.prototype.resize = function() {
            var e = 1;
            e = this.game.width / r.Constants.WIDTH, e = e > 1 ? 1 : e, this.garageBtn.x = this.game.width - 120, 
            this.musicBtn.x = this.game.width - 35, this.bgTop.x = this.game.width - 250, 
            this.background.scale.set(e, e), this.background.alignIn(this.world.bounds, Phaser.BOTTOM_CENTER), 
            this.logo.scale.set(e), this._armatureDisplay.x = -this.background.x - 50, 
            this.game.width > 820 ? this.blackRightBG.x = 900 : this.game.width - 110 > 450 ? this.blackRightBG.x = this.game.width - 110 : this.blackRightBG.x = this.game.width, 
            this.game.width > r.Constants.WIDTH && (this.google_btn.x = 110 - (this.game.width - r.Constants.WIDTH) / 2, 
            this.apple_btn.x = this.google_btn.x), this.playBtn.x = this.game.width - 250, 
            this.playBtn.y = 200, this.moregames.x = this.game.width - 100, this.moregames.y = this.game.height - 180, 
            this.playBtn.scale.set(e), this.moregames.scale.set(e), this.textVersion.x = this.game.width - 60, 
            this.textVersion.y = this.game.height - 20, this.resizePopup(e), t.prototype.resize.call(this);
        }, e.prototype.shutdown = function() {
            t.prototype.shutdown.call(this), this.background = null, this.popup = null, 
            this.popup_btn = null, this.playBtn = null, this.moregames = null, this.musicBtn = null, 
            this.bgTop = null, this._armatureDisplay = null;
        }, e.Name = "menu", e.dbInited = !1, e;
    }(Phaser.State);
    e.default = _;
}, function(t, e) {
    var i;
    i = function() {
        return this;
    }();
    try {
        i = i || Function("return this")() || (0, eval)("this");
    } catch (t) {
        "object" == typeof window && (i = window);
    }
    t.exports = i;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {}
        return t.DBBike = "bikes_texture", t.DBMenu = "menu_texture", t.MapBg = "0bg_garage", 
        t.MapBgXs = "0bg_garage_xs", t.preloadList = [], t.list = [ t.MapBgXs, t.DBMenu ], 
        t.fullList = [ t.DBBike, t.MapBg ], t;
    }();
    e.default = s;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0, i(13), i(10);
    var n = i(2), o = i(16), a = i(28), r = function(t) {
        function e() {
            var i = t.call(this) || this;
            return i.name = e.Name, i.loadComplete = !0, i.wait = null, i.mainParent = null, 
            i;
        }
        return s(e, t), e.prototype.preload = function() {
            var e = this;
            t.prototype.preload.call(this), this.wait = this.game.add.text(this.game.width / 2, this.game.height / 2, "LOADING...", n.Constants.styleCredits0), 
            this.wait.anchor.set(.5), this.game.sound.muteOnPause = !0, this.game.load.onFileComplete.add(this.fileComplete, this);
            var i = "x" + n.Constants.GAME_SCALE + "/";
            n.JSONData.list.forEach(function(t) {
                e.game.load.json(t, "assets/levels/" + t + ".json");
            }), n.Images.list.forEach(function(t) {
                e.game.load.image(t, "assets/images/" + i + t + ".png");
            }), n.Atlases.list.forEach(function(t) {
                e.game.load.atlas(t, "assets/atlases/" + i + t + ".png", "assets/atlases/" + i + t + ".json");
            });
            e.game.load.image('0logo0000', "assets/images/0logo0000.png");
            n.Sounds.list.forEach(function(t) {
                e.game.load.audio(t, [ "assets/sound/" + t + ".mp3" ]);
            }), this.game.scale.onSizeChange.add(function() {
                e.game.state.getCurrentState().resize();
            }, this);
        }, e.prototype.init = function() {
            t.prototype.init.call(this), this.mainParent = this.game.add.group(), 
            this.mainParent.x = this.game.width / 2, this.mainParent.y = this.game.height / 2 - 80;
        }, e.prototype.create = function() {
            t.prototype.create.call(this);
        }, e.prototype.update = function() {
            t.prototype.update.call(this), this.loadComplete && (this.loadComplete = !1, 
            e.game = this.game, new o.default(this.game, 0, a.default.Name));
        }, e.prototype.fileComplete = function(t, e, i, s, n) {
            this.wait.setText("Loading..." + t + "%");
            window.parent.gdsdk.assetLoader.onProgress(t / 100);
        }, e.prototype.resize = function() {
            var e = 1;
            e = this.game.width / n.Constants.WIDTH, e = e > 1 ? 1 : e, this.mainParent && (this.mainParent.x = this.game.width / 2, 
            this.mainParent.y = this.game.height / 2 - 80), this.wait && this.wait.position.set(this.game.width / 2, this.game.height / 2), 
            t.prototype.resize.call(this);
        }, e.prototype.shutdown = function() {
            t.prototype.shutdown.call(this);
        }, e.Name = "preloader", e.game = null, e;
    }(Phaser.State);
    e.default = r;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = nape.geom.Vec2, n = function() {
        function t() {
            this.tweened = !1, this.pathes = [];
        }
        return t.prototype.reset = function() {
            this.prevPath = null, this.tweened = !1;
        }, t.prototype.addPathByPoints = function(t) {
            var e = new o(t);
            this.pathes.push(e);
        }, t.prototype.getPathPointXY = function(t, e) {
            for (var i = NaN, s = this.pathes.length, n, o = 0; o < s; o++) {
                var a = this.pathes[o], r = a.getPoint(t, e);
                isNaN(r) || (isNaN(i) ? (i = r, n = a) : r < i && (i = r, n = a));
            }
            return null !== this.prevPath && this.prevPath !== n && (this.tweened = !0), 
            this.prevPath = n, i;
        }, t.prototype.clearPrevPath = function() {
            this.tweened = !1, this.prevPath = null;
        }, t.prototype.clear = function() {
            this.clearPrevPath(), this.pathes.splice(0, this.pathes.length);
        }, Object.defineProperty(t, "instance", {
            get: function() {
                return null === t._instance && (t._instance = new t()), t._instance;
            },
            enumerable: !0,
            configurable: !0
        }), t._instance = null, t;
    }();
    e.CameraPathes = n;
    var o = function() {
        function t(t) {
            this.points = t, this.minX = t[0].x, this.maxX = t[t.length - 1].x;
        }
        return t.prototype.getPoint = function(t, e) {
            if (t < this.minX || t > this.maxX) return NaN;
            for (var i = this.points.length, n = s.get(0, 0), o = 1; o < i; o++) {
                var a = this.points[o];
                if (a.x >= t) {
                    var r = this.points[o - 1], h = t - r.x;
                    n.x = a.x - r.x, n.y = a.y - r.y;
                    var l = h * Math.tan(n.angle), c = r.y + l;
                    return c < e ? NaN : c;
                }
            }
            return NaN;
        }, t;
    }();
    e.CameraPath = o;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {}
        return Object.defineProperty(t, "map", {
            get: function() {
                return t._map;
            },
            set: function(e) {
                t._map !== e && t.data.reset(), t._map = e;
            },
            enumerable: !0,
            configurable: !0
        }), t.EDITED = -1, t.MAP_COUNT = 50, t._map = {}, t;
    }();
    e.RacesData = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {}
        return t.raceId = 0, t.currentLevel = null, t.currentCar = null, t.raceResult = 0, 
        t.carId = -1, t;
    }();
    e.GameData = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = Phaser.Keyboard, n = i(2), o = i(14), a = i(12), r = function() {
        function t() {
            this.container = null, this.btnUp = null, this.btnDown = null, this.btnLeft = null, 
            this.btnRight = null, this._isbtnUp = !1, this._isbtnDown = !1, this._isbtnLeft = !1, 
            this._isbtnRight = !1;
        }
        return Object.defineProperty(t.prototype, "isbtnUp", {
            get: function() {
                return a.default.isDesktop ? this.keyboard.isDown(s.UP) || this.keyboard.isDown(s.W) : this._isbtnUp || this.keyboard.isDown(s.UP) || this.keyboard.isDown(s.W);
            },
            enumerable: !0,
            configurable: !0
        }), Object.defineProperty(t.prototype, "isbtnDown", {
            get: function() {
                return a.default.isDesktop ? this.keyboard.isDown(s.DOWN) || this.keyboard.isDown(s.S) : this._isbtnDown || this.keyboard.isDown(s.DOWN) || this.keyboard.isDown(s.S);
            },
            enumerable: !0,
            configurable: !0
        }), Object.defineProperty(t.prototype, "isbtnLeft", {
            get: function() {
                return a.default.isDesktop ? this.keyboard.isDown(s.LEFT) || this.keyboard.isDown(s.A) : this._isbtnLeft || this.keyboard.isDown(s.LEFT) || this.keyboard.isDown(s.A);
            },
            enumerable: !0,
            configurable: !0
        }), Object.defineProperty(t.prototype, "isbtnRight", {
            get: function() {
                return a.default.isDesktop ? this.keyboard.isDown(s.RIGHT) || this.keyboard.isDown(s.D) : this._isbtnRight || this.keyboard.isDown(s.RIGHT) || this.keyboard.isDown(s.D);
            },
            enumerable: !0,
            configurable: !0
        }), t.prototype.init = function(t, e) {
            this.container = t, this.game = e, this.container.inputEnableChildren = !0, 
            this.keyboard = this.game.input.keyboard, this.keyboard.addKeyCapture(s.RIGHT), 
            this.keyboard.addKeyCapture(s.LEFT), this.keyboard.addKeyCapture(s.DOWN), 
            this.keyboard.addKeyCapture(s.UP), a.default.isDesktop || this.createButtons();
        }, t.prototype.createButtons = function() {
            var t = this.game.add.image(0, 0, n.Atlases.Garage, "arrow_key0000");
            t.anchor.set(.5), this.btnUp = new o.default(this.game, "", {}, null, null, n.Atlases.Garage), 
            this.btnUp.setFrames("btn_body0000", "btn_body0000", "btn_body0001", "btn_body0000"), 
            this.btnUp.x = this.game.width - 70, this.btnUp.y = this.game.height - 70, 
            this.btnUp.scale.set(1.3), this.btnUp.btn.events.onInputDown.add(this.upTap, this), 
            this.btnUp.btn.events.onInputUp.add(this.upUnTap, this), this.container.addChild(this.btnUp), 
            this.btnUp.label.parent.addChild(t), t = this.game.add.image(0, 0, n.Atlases.Garage, "arrow_key0000"), 
            t.anchor.set(.5), t.rotation = 180 * Math.PI / 180, this.btnDown = new o.default(this.game, "", {}, null, null, n.Atlases.Garage), 
            this.btnDown.setFrames("btn_body0000", "btn_body0000", "btn_body0001", "btn_body0000"), 
            this.btnDown.x = this.game.width - 220, this.btnDown.y = this.game.height - 70, 
            this.btnDown.scale.set(1.3), this.btnDown.btn.events.onInputDown.add(this.downTap, this), 
            this.btnDown.btn.events.onInputUp.add(this.downUnTap, this), this.container.addChild(this.btnDown), 
            this.btnDown.label.parent.addChild(t), t = this.game.add.image(0, 0, n.Atlases.Garage, "arrow_key20000"), 
            t.anchor.set(.5), t.scale.set(-1, 1), this.btnLeft = new o.default(this.game, "", {}, null, null, n.Atlases.Garage), 
            this.btnLeft.setFrames("btn_body0000", "btn_body0000", "btn_body0001", "btn_body0000"), 
            this.btnLeft.x = 70, this.btnLeft.y = this.game.height - 70, this.btnLeft.scale.set(1.3), 
            this.btnLeft.btn.events.onInputDown.add(this.leftTap, this), this.btnLeft.btn.events.onInputUp.add(this.leftUnTap, this), 
            this.container.addChild(this.btnLeft), this.btnLeft.label.parent.addChild(t), 
            t = this.game.add.image(0, 0, n.Atlases.Garage, "arrow_key20000"), t.anchor.set(.5), 
            this.btnRight = new o.default(this.game, "", {}, null, null, n.Atlases.Garage), 
            this.btnRight.setFrames("btn_body0000", "btn_body0000", "btn_body0001", "btn_body0000"), 
            this.btnRight.x = 220, this.btnRight.y = this.game.height - 70, this.btnRight.scale.set(1.3), 
            this.btnRight.btn.events.onInputDown.add(this.rightTap, this), this.btnRight.btn.events.onInputUp.add(this.rightUnTap, this), 
            this.container.addChild(this.btnRight), this.btnRight.label.parent.addChild(t);
        }, t.prototype.upTap = function() {
            this._isbtnUp = !0;
        }, t.prototype.downTap = function() {
            this._isbtnDown = !0;
        }, t.prototype.leftTap = function() {
            this._isbtnLeft = !0;
        }, t.prototype.rightTap = function() {
            this._isbtnRight = !0;
        }, t.prototype.upUnTap = function() {
            this._isbtnUp = !1;
        }, t.prototype.downUnTap = function() {
            this._isbtnDown = !1;
        }, t.prototype.leftUnTap = function() {
            this._isbtnLeft = !1;
        }, t.prototype.rightUnTap = function() {
            this._isbtnRight = !1;
        }, t.prototype.resize = function(t) {
            this.container && (this.container.scale.set(t), this.btnUp.x = this.game.width / t - 70, 
            this.btnUp.y = this.game.height / t - 70, this.btnDown.x = this.game.width / t - 220, 
            this.btnDown.y = this.game.height / t - 70, this.btnLeft.x = 70, this.btnLeft.y = this.game.height / t - 70, 
            this.btnRight.x = 220, this.btnRight.y = this.game.height / t - 70);
        }, Object.defineProperty(t, "instance", {
            get: function() {
                return t._instance || (t._instance = new t()), t._instance;
            },
            enumerable: !0,
            configurable: !0
        }), t;
    }();
    e.default = r;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = i(2), n = i(14), o = i(23), a = i(35), r = i(19), h = i(4), l = i(17), c = i(8), u = i(15), d = i(5), p = i(12), f = i(24), y = function() {
        function t() {
            this.stars = null, this.signalRestart = null, this.signalPause = null, 
            this.signalToggleMusic = null, this.game = null, this.scl = 1, this.container = null, 
            this.bgBtnRight = null, this.timer = null, this.helperText = null, this.continueText = null, 
            this.bgBtnLeft = null, this.time = 0, this.helperShow = !1, this.continueShow = !1, 
            this.lFront = null, this.lBack = null, this.flipTexts = null, this.flipBG = null, 
            this.MSG_DELAY = 40;
        }
        return t.prototype.setTimer = function() {
            var t = Math.ceil(100 * h.MaxGameCore.instance.timer), e = t / 100 >> 0;
            t -= 100 * e;
            var i = (e < 10 ? "0" + e : e) + "." + t;
            i.length < 5 && (i += "0"), this.timer.setText(i);
        }, t.prototype.showFlipMsg = function(t, e) {
            var i = "FLIP", n = "";
            n = n + "-" + .5 * t + " sec", this.flipTexts.setText(n), this.flipBG.setText(n), 
            t > 1 && (i = i + " " + t + "X"), this.lFront.setText(i), this.lBack.setText(i), 
            h.MaxGameCore.instance.timer -= .5 * t, this.startTextAnim(this.flipTexts, this.hideFlipTxtAnim, this), 
            c.default.getInstance().play(s.Sounds.FlipSound());
        }, t.prototype.startTextAnim = function(t, e, i) {
            t.scale.set(.1), this.flipBG.stroke = "#000000", this.flipBG.strokeThickness = 2, 
            t.label.stroke = "#FFFFFF", t.label.strokeThickness = 5;
            var s = this.game.add.tween(t.scale);
            t.alpha = 1, s.to({
                x: 1,
                y: 1
            }, 350, Phaser.Easing.Back.Out, !0), s.onComplete.addOnce(e, i);
        }, t.prototype.hideFlipTxtAnim = function() {
            this.game.add.tween(this.flipTexts).to({
                alpha: 0
            }, 250, Phaser.Easing.Linear.None, !0, 500);
        }, t.prototype.release = function() {
            this.flipTexts = null, this.flipBG = null, this.bgBtnRight = null, this.bgBtnLeft = null, 
            this.helperText = null, this.continueText = null, this.continueShow = !1, 
            this.helperShow = !1, this.game = null, this.timer = null, this.pauseBtn = null, 
            this.restartBtn = null, this.musicBtn = null, this.stars = null, this.signalToggleMusic.removeAll(), 
            this.signalRestart.removeAll(), this.signalPause.removeAll(), this.signalToggleMusic = null, 
            this.signalRestart = null, this.signalPause = null, this.container.destroy(), 
            this.container = null;
        }, t.prototype.showControlsHint = function() {
            this.helperText.visible = !0, this.continueText.visible = !1, this.helperShow = !0, 
            this.continueShow = !1;
        }, t.prototype.showDeathHint = function() {
            h.MaxGameCore.instance.finished || (f.default.getInstance().dispatchStop(), 
            this.continueText.visible = !0), this.helperText.visible = !1, this.helperShow = !1, 
            this.continueShow = !0, c.default.getInstance().play(s.Sounds.DieSound());
        }, t.prototype.hideControlsHint = function() {
            this.helperShow = !1, this.continueShow = !1, this.helperText.visible = !1, 
            this.continueText.visible = !1;
        }, t.prototype.showTimer = function() {
            this.timer.visible || h.MaxGameCore.instance.finished || (this.timer.visible = !0, 
            this.helperShow && (this.helperText.visible = !0), this.continueShow && (this.continueText.visible = !0), 
            a.default.instance.container.visible = !0);
        }, t.prototype.hideTimer = function() {
            this.timer.visible && (this.timer.visible = !1, this.helperText.visible = !1, 
            this.continueText.visible = !1, a.default.instance.container.visible = !1);
        }, t.prototype.init = function(e, i) {
            if (this.container = e, this.game = i, p.default.isDesktop || (t.MSG_CONTINUE = "Tap to continue", 
            t.MSG_HELP = "Use arrows to move"), this.scl = Math.max(this.game.width, this.game.height) / s.Constants.WIDTH, 
            this.scl = this.scl > 1 ? 1 : this.scl, this.signalRestart = new Phaser.Signal(), 
            this.signalPause = new Phaser.Signal(), this.signalToggleMusic = new Phaser.Signal(), 
            this.timer = new n.default(this.game, "00.00", s.Constants.styleTimer, null, null, s.Atlases.Garage), 
            this.timer.setFrames("timer_bg0000", "timer_bg0000", "timer_bg0000", "timer_bg0000"), 
            this.timer.x = this.game.width / 2, this.timer.y = 25, this.timer.label.x = -2, 
            this.timer.label.anchor.set(0, .6), this.timer.inputEnableChildren = !1, 
            this.helperText = new n.default(this.game, t.MSG_HELP, s.Constants.styleHelp, null, null, s.Atlases.Garage), 
            this.helperText.setFrames("0popup_bg0000", "0popup_bg0000", "0popup_bg0000", "0popup_bg0000"), 
            this.helperText.x = this.game.width / 2, this.helperText.y = this.game.height + this.helperText.height / 2 - 90 * s.Constants.GAME_SCALE, 
            this.helperText.label.anchor.set(.5, 5.5), this.helperText.visible = !1, 
            this.helperText.btn.inputEnabled = !1, p.default.isDesktop) {
                var r = void 0;
                r = d.GraphicUtil.game.add.sprite(0, 0, s.Atlases.Garage, "arrow_keys0000"), 
                r.animations.add("arrow_keys", [ "arrow_keys0000", "arrow_keys0001" ], 5, !0), 
                r.y = -.5 * this.helperText.height + 24, r.x = 115, r.animations.getAnimation("arrow_keys").play(2, !0), 
                this.helperText.addChild(r);
            }
            this.continueText = new n.default(this.game, t.MSG_CONTINUE, s.Constants.styleHelp, null, null, s.Atlases.Garage), 
            this.continueText.setFrames("0popup_bg0000", "0popup_bg0000", "0popup_bg0000", "0popup_bg0000"), 
            this.continueText.x = this.game.width / 2, this.continueText.y = this.game.height + this.helperText.height / 2 - 90 * s.Constants.GAME_SCALE, 
            this.continueText.label.anchor.set(.5, 5.5), this.continueText.visible = !1, 
            this.bgBtnRight = this.game.add.image(this.game.width, 0, s.Atlases.Garage, "pause_bg0000"), 
            this.bgBtnRight.scale.set(-1.4, 1), this.bgBtnLeft = this.game.add.image(0, 0, s.Atlases.Garage, "pause_bg0000"), 
            this.bgBtnLeft.scale.set(1.4, 1), this.restartBtn = this.game.add.image(0, 0, s.Atlases.Garage, "restart_btn0000"), 
            this.pauseBtn = this.game.add.image(this.game.width - 90, 0, s.Atlases.Garage, "InGamePauseButton0000"), 
            this.musicBtn = this.game.add.image(this.game.width - 58, 0, s.Atlases.Garage, "InGameMusicButton0000"), 
            this.stars = this.game.add.text(45, 6, "#" + (o.default.LevelNum + 1), s.Constants.styleMoney), 
            this.flipTexts = new n.default(i, "", s.Constants.styleTrick, null, null, s.Atlases.Garage), 
            this.flipTexts.setFrames("bg0000", "bg0000", "bg0000", "bg0000"), this.flipTexts.label.setMaxSize(200, 45), 
            this.flipTexts.label.y = 20, this.flipTexts.alpha = 0, this.lBack = new l.default(this.game, 0, -20, "FLIP", s.Constants.styleTrick), 
            this.lBack.anchor.set(.5), this.flipTexts.label.parent.addChildAt(this.lBack, 0), 
            this.lBack.stroke = "#FFFFFF", this.lBack.strokeThickness = 5, this.lFront = new l.default(this.game, 0, -20, "FLIP", s.Constants.styleTrick), 
            this.lFront.anchor.set(.5), this.flipTexts.label.parent.addChild(this.lFront), 
            this.lFront.stroke = "#000000", this.lFront.strokeThickness = 2, this.flipBG = new l.default(this.game, 0, 20, "", s.Constants.styleTrick), 
            this.flipBG.anchor.set(.5), this.flipTexts.label.parent.addChild(this.flipBG), 
            this.restartBtn.inputEnabled = !0, this.restartBtn.events.onInputDown.add(this.onRestart, this), 
            this.bgBtnLeft.inputEnabled = !0, this.bgBtnLeft.events.onInputDown.add(this.onRestart, this), 
            this.pauseBtn.inputEnabled = !0, this.pauseBtn.events.onInputDown.add(this.onPause, this), 
            this.musicBtn.inputEnabled = !0, this.musicBtn.events.onInputDown.add(this.toggleMusic, this), 
            this.updateSoundButtons(), this.container.addChild(this.bgBtnRight), 
            this.container.addChild(this.bgBtnLeft), this.container.addChild(this.pauseBtn), 
            this.container.addChild(this.restartBtn), this.container.addChild(this.musicBtn), 
            this.container.addChild(this.flipTexts), this.container.addChild(this.stars), 
            this.container.addChild(this.timer), this.container.addChild(this.helperText), 
            this.container.addChild(this.continueText), p.default.isDesktop || a.default.instance.container.parent.addChild(a.default.instance.container), 
            this.flipTexts.x = .5 * this.game.width / this.scl, this.flipTexts.y = .2 * s.Constants.HEIGHT;
        }, t.prototype.toggleMusic = function() {
            this.signalToggleMusic.dispatch();
        }, t.prototype.updateSoundButtons = function() {
            var t = u.default.getInstance().music ? 0 : 1;
            t += u.default.getInstance().sfx ? 0 : 1, this.musicBtn.loadTexture(s.Atlases.Garage, "InGameMusicButton000" + t);
        }, t.prototype.resize = function(t) {
            this.container.scale.set(t), this.bgBtnRight.x = this.game.width / t, 
            this.musicBtn.x = this.game.width / t - 58, this.pauseBtn.x = this.game.width / t - 100, 
            this.bgBtnRight.y = 0, this.bgBtnLeft.y = 0, this.game.state.current === r.default.Name && this.resizeGameplay(t), 
            p.default.isDesktop || a.default.instance.resize(t);
        }, t.prototype.resizeGameplay = function(t) {
            this.flipTexts.x = .5 * this.game.width;
        }, t.prototype.onPause = function() {
            this.signalPause.dispatch();
        }, t.prototype.onRestart = function() {
            this.signalRestart.dispatch();
        }, Object.defineProperty(t, "instance", {
            get: function() {
                return t._instance || (t._instance = new t()), t._instance;
            },
            enumerable: !0,
            configurable: !0
        }), t.MSG_CONTINUE = "Press SPACE to continue", t.MSG_HELP = "Use arrows to move", 
        t;
    }();
    e.default = y;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = i(46), n = function() {
        function t() {}
        return t.prototype.init = function(t, e) {
            this.prevX = t, this.prevY = e, this.prevDist = 0;
        }, t.prototype.emit = function(e, i) {
            var n = Math.sqrt((e - this.prevX) * (e - this.prevX) + (i - this.prevY) * (i - this.prevY));
            if (n < t.MIN_DIST) s.TrailPartObject.get().put(e, i), this.prevX = e, 
            this.prevY = i, this.prevDist = n; else for (var o = Math.atan2(i - this.prevY, e - this.prevX), a = Math.cos(o), r = Math.sin(o); n > t.MIN_DIST; ) this.prevX += t.MIN_DIST * a, 
            this.prevY += t.MIN_DIST * r, s.TrailPartObject.get().put(this.prevX, this.prevY), 
            n -= t.MIN_DIST;
        }, t.MIN_DIST = 16, t;
    }();
    e.TrailParticlesSystem = n;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(0), o = i(1), a = i(4), r = i(5), h = i(3), l = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.create(), e;
        }
        return s(e, t), e.get = function() {
            return new e();
        }, e.prototype.create = function(t) {
            void 0 === t && (t = null), this.type = o.ObjectTypes.EFFECT, this.graphic = r.GraphicUtil.createMovieClip(null, h.AssetsStorage.instance.getByKey("car_exp_anim"), 30, !1);
            var e = h.AssetsStorage.instance.getByKey("car_exp_anim");
            this.graphic.animations.getAnimation(e).onComplete.add(this.animComplete, this), 
            this.graphic.completeCallback = this.animComplete, this.graphic.scale.set(2), 
            this.graphic.visible = !1, a.MaxGameCore.instance.add(this);
        }, e.prototype.animComplete = function(t) {
            this.active = !1, this.graphic.visible = !1, null !== this.completeCallback && (this.completeCallback(), 
            this.completeCallback = null);
        }, e.prototype.activate = function(t, e, i, s, n) {
            void 0 === i && (i = null), void 0 === s && (s = null), void 0 === n && (n = null), 
            this.active = !0, this.graphic.x = t, this.graphic.y = e, this.graphic.visible = !0, 
            this.maxSizeCallback = i, this.completeCallback = s, this.completeCallbackContext = n;
            var o = h.AssetsStorage.instance.getByKey("car_exp_anim");
            this.graphic.animations.getAnimation(o).play(30);
        }, e.prototype.restart = function() {
            this.active && (this.graphic.visible = !1, this.active = !1, this.maxSizeCallback = null, 
            this.completeCallback = null, this.completeCallbackContext = null);
        }, e.prototype.update = function(t) {
            void 0 === t && (t = 0), this.active && null !== this.maxSizeCallback && (this.maxSizeCallback(this.completeCallbackContext), 
            this.maxSizeCallback = null, this.completeCallbackContext = null);
        }, e.prototype.release = function() {
            this.maxSizeCallback = null, this.completeCallback = null, this.completeCallbackContext = null, 
            t.prototype.release.call(this);
        }, e;
    }(n.GameObject);
    e.CarExplodeObject = l;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = i(2), n = i(26), o = function() {
        function t() {}
        return t.prototype.init = function(t) {
            this.inited || (this.inited = !0, this.game = t, this.loader = new Phaser.Loader(t), 
            this.loadArt());
        }, t.prototype.loadArt = function() {
            var t = this;
            this.loader.onFileComplete.add(this.fileArtComplete, this);
            var e = "x" + s.Constants.GAME_SCALE + "/";
            s.Atlases.fullList.forEach(function(i) {
                t.loader.atlas(i, "assets/atlases/" + e + i + ".png", "assets/atlases/" + e + i + ".json");
            }), n.default.fullList.forEach(function(e) {
                t.loader.json(e, "assets/levels/" + e + ".json");
            }), s.Images.fullList.forEach(function(i) {
                if (i === '0bg_garage') {
                    t.loader.image(i, "assets/images/" + e + i + ".jpg");
                } else {
                    t.loader.image(i, "assets/images/" + e + i + ".png");
                }
            }), this.loader.start();
        }, t.prototype.fileArtComplete = function(e, i, n, o, a) {
            i === s.Images.MapBg && (t.isMapReady = !0), a === o && (t.isArtReady = !0, 
            this.loader.onFileComplete.remove(this.fileArtComplete, this), this.loadSfx());
        }, t.prototype.loadSfx = function() {
            var t = this;
            this.loader.onFileComplete.add(this.fileSfxComplete, this), s.Sounds.fullList.forEach(function(e) {
                t.loader.audio(e, [ "assets/sound/" + e + ".mp3" ]);
            }), this.loader.start();
        }, t.prototype.fileSfxComplete = function(e, i, s, n, o) {
            o === n && (t.isSfxReady = !0, this.loader.onFileComplete.remove(this.fileSfxComplete, this), 
            t.sfxReady.dispatch(), this.loadTracks());
        }, t.prototype.loadTracks = function() {
            var t = this;
            this.loader.onFileComplete.add(this.fileTracksComplete, this), s.Sounds.tracksList.forEach(function(e) {
                t.loader.audio(e, [ "assets/sound/" + e + ".mp3" ]);
            }), this.loader.start();
        }, t.prototype.fileTracksComplete = function(e, i, s, n, o) {
            o === n && (t.isTracksReady = !0, t.trackReady.dispatch(), this.loader.onFileComplete.remove(this.fileTracksComplete, this));
        }, t.getInstance = function() {
            return t.instance || (t.instance = new t()), this.instance;
        }, t.isMapReady = !1, t.isArtReady = !1, t.isSfxReady = !1, t.isTracksReady = !1, 
        t.trackReady = new Phaser.Signal(), t.sfxReady = new Phaser.Signal(), t;
    }();
    e.default = o;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(2), o = function(t) {
        function e(e, i, s) {
            void 0 === s && (s = null);
            var o = t.call(this, e) || this;
            o.beginFill(i, 1), o.drawRect(0, 0, o.game.width, o.game.height), o.endFill(), 
            e.add.group(o, "white", !0).add(o);
            var a = o.game.add.text(o.game.width / 2, o.game.height / 2, "LOADING...", n.Constants.styleCredits0);
            a.anchor.set(.5), o.addChild(a);
            var r = o.game.add.tween(o);
            return r.to({
                alpha: 0
            }, 100), r.onComplete.add(function() {
                null !== s && s();
            }), r.start(), o;
        }
        return s(e, t), e;
    }(Phaser.Graphics);
    e.default = o;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = i(10), n = i(0), o = function() {
        function t() {}
        return t.setTransform = function(t, e, i, s, n, o, a, r) {
            void 0 === n && (n = null), void 0 === o && (o = null), void 0 === a && (a = null), 
            void 0 === r && (r = null), t.x = e, t.y = i, t.rotation = s, n && (t.pivot.x = n), 
            o && (t.pivot.y = o), a && (t.scale.x = a), r && (t.scale.y = r);
        }, t.release = function() {
            for (var e in t.mapTexture) if (t.mapTexture.hasOwnProperty(e)) {
                var i = t.mapTexture[e];
                i.destroy(!0);
            }
            t.mapTexture = {};
        }, t.drawBitmapPath = function(e, i, s) {
            var n = s.length, o = [], a = 0, r = null;
            for (a = 0; a < n; a++) o.push(new Phaser.Point(s[a].x, s[a].y));
            r = t.choosePic(e, o.slice()), i.addChild(r);
        }, t.drawBitmapPath2 = function(e, i, s) {
            var o = new Phaser.Image(n.GraphicUtil.game, -200, -200, n.GraphicUtil.currentAtlass, e + "0000"), a = [];
            t.addPoints(s, o.width, a), t.drawOld(e, i, a);
        }, t.addPoints = function(t, e, i) {
            var n, o, a = t.length, r = 0, h = 0, l = 0, c = 0, u = 0, d = 0, p = new s.Point();
            for (r = 0; r < a - 1; r++) n = t[r], o = t[r + 1], h += Phaser.Point.distance(n, o);
            for (l = h, i.push(new s.Point(t[0].x, t[0].y)); h > .15; ) n = i[i.length - 1], 
            o = t[d + 1], c = Phaser.Point.distance(n, o), c > e ? (u = e / c, c *= u, 
            Phaser.Point.interpolate(n, o, u, p), i.push(new s.Point(p.x, p.y))) : (d++, 
            i.push(new s.Point(t[d].x, t[d].y))), h -= c;
            return l;
        }, t.choosePic = function(e, i) {
            if (void 0 === t.mapTexture[e]) {
                var s = new Phaser.Image(n.GraphicUtil.game, 0, 0, n.GraphicUtil.currentAtlass, e + "0000"), o = s.generateTexture();
                s.visible = !1, t.mapTexture[e] = o;
            }
            return n.GraphicUtil.game.add.rope(0, 0, t.mapTexture[e], null, i);
        }, t.drawOld = function(t, e, i) {
            var s, o, a = 0, r = i.length, h = 0, l = null;
            for (h = 0; h < r && h !== r - 1; h++) {
                s = i[h], o = i[h + 1];
                var c = o.x - s.x, u = o.y - s.y, d = Math.atan(u / c);
                c < 0 && (d += Math.PI), l = n.GraphicUtil.game.add.image(s.x, s.y, n.GraphicUtil.currentAtlass, t + "0000"), 
                0 === h && (a = d), l.anchor.set(0, .5), a = d, l.rotation = d, 
                l.width = Math.sqrt(c * c + u * u), e.addChild(l);
            }
        }, t.mapTexture = {}, t;
    }();
    e.Drawing = o;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {}
        return t.prototype.add = function(t) {}, t.prototype.release = function() {}, 
        t.prototype.update = function(t) {}, t.prototype.start = function() {}, 
        t;
    }();
    e.GamePhysics = s;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.space.Space, o = i(42), a = i(18), r = function(t) {
        function e() {
            var i = t.call(this) || this;
            return e.space = new n(), i;
        }
        return s(e, t), e.prototype.start = function() {}, e.prototype.update = function(t) {
            e.space.step(.5 * t), e.space.step(.5 * t);
            for (var i = e.space.liveBodies.iterator(), s; i.hasNext(); ) {
                var n = i.next(), o = n.userData;
                o.graphic ? (s = o.graphic, s.x = n.position.x, s.y = n.position.y, 
                s.rotation = n.rotation % (2 * Math.PI)) : o.graphicEx && (s = o.graphicEx, 
                s.x = n.position.x, s.y = n.position.y, s.rotation = n.rotation % (2 * Math.PI));
            }
        }, e.prototype.add = function(t) {
            null !== t.body.compound ? t.body.compound.space = e.space : t.body.space = e.space;
        }, e.prototype.release = function() {
            for (t.prototype.release.call(this); !e.space.bodies.empty(); ) a.NapeUtil.disposeBody(e.space.bodies.at(0));
        }, e;
    }(o.GamePhysics);
    e.NapePhysics = r;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = i(0), n = i(32), o = function() {
        function t() {
            this.object = null, this.car = null, this.tweening = !1;
        }
        return t.prototype.setup = function(t, e, i, s) {
            this.maxScale = this.maxScale, this.tweening = !1, this.viewportW = e, 
            this.viewportH = i, this.viewportHalfH = .5 * i, this.viewportHalfW = .5 * e, 
            this.object = t, this.prevX = t.x, this.prevY = t.y, this.car = s, this.prevScale = t.scale.x, 
            this.prevFrameH = i, n.CameraPathes.instance.tweened = !1, this.shakeX = 0, 
            this.shakeY = 0;
        }, t.prototype.hardFocusOnCar = function(e, i, s) {
            this.update(e + t.CAR_DX / s, i - 100, s, !1);
        }, t.prototype.shake = function() {
            var t = s.GraphicUtil.game.add.tween(this);
            t.to({
                shakeX: 15,
                shakeY: 15
            }, 100, Phaser.Easing.Bounce.InOut, !1, 0, 3, !0), t.start();
        }, t.prototype.shakeContainer = function(t) {
            void 0 === t && (t = null);
            var e = s.GraphicUtil.game.add.tween(t), i = t.x, n = t.y;
            e.to({
                x: t.x - 10,
                y: t.y - 10
            }, 15, Phaser.Easing.Bounce.InOut, !1, 0, 3, !0), e.onComplete.addOnce(function() {
                t.x = i, t.y = n;
            }, this), e.start();
        }, t.prototype.update = function(e, i, s, n) {
            void 0 === n && (n = !1);
            var o, a, r = 1;
            if (n) {
                var h = .4;
                this.prevX += .4 * (e - this.prevX), this.prevY += .4 * (i - this.prevY), 
                r = this.prevScale + (s - this.prevScale), o = -this.prevX * r + this.viewportHalfW, 
                a = -this.prevY * r + this.viewportHalfH;
            } else r = s, o = -e * r + this.viewportHalfW, a = -i * r + this.viewportHalfH, 
            this.prevX = e, this.prevY = i;
            this.prevScale = r, t.x = -o / r, t.y = -a / r, this.car.finished || this.updateObject(o + this.shakeX, a + this.shakeY, r), 
            t.w = this.viewportW / r, t.h = this.viewportH / r;
        }, t.prototype.updateObject = function(t, e, i) {
            this.object.scale.set(i), this.object.x = t, this.object.y = e;
        }, t.prototype.focusOnCar = function(e, i, s) {
            var o = n.CameraPathes.instance.getPathPointXY(e, i), a = !1, r = 1, h = this.getFrameHBySpeed(s), l, c;
            if (isNaN(o)) r = t.SCALE_MULT * this.viewportH / h, l = e + t.CAR_DX / r, 
            c = i - 100; else {
                var u = 200, d = o - i + 200;
                d > h && (h = d), r = t.SCALE_MULT * this.viewportH / h, c = o - .5 * h, 
                l = e + t.CAR_DX / r, a = n.CameraPathes.instance.tweened;
            }
            a && (this.tweening = !0), this.update(l, c, r, this.tweening);
        }, t.prototype.focusOnCameraZone = function(t, e) {
            var i = s.CameraZone.current, n = i.x, o = i.y;
            i.move === s.CameraZone.HOR ? n = t < i.minMove ? i.minMove : t > i.maxMove ? i.maxMove : t : i.move === s.CameraZone.VER && (o = e < i.minMove ? i.minMove : e > i.maxMove ? i.maxMove : e), 
            this.tweening = !0, this.update(n, o, i.scale, !0);
        }, t.prototype.focusOnPoint = function(t, e) {
            this.tweening = !0, this.update(t, e, 1, !0);
        }, t.prototype.getFrameHBySpeed = function(t) {
            var e = this.viewportH, i = 500, s = 3e3;
            if (t > 500) {
                var n = this.viewportH;
                t = t > 3e3 ? 3e3 : t;
                e += (t - 500) / 2500 * n;
            }
            var o = e - this.prevFrameH, a = 2;
            return o < -2 ? e = this.prevFrameH - 2 : o > 8 && (e = this.prevFrameH + 8), 
            this.prevFrameH = e, e;
        }, t.prototype.release = function() {
            this.object = null, this.car = null;
        }, t.inCamera = function(e, i, s) {
            return e > t.x - s && e < t.x + t.w + s && i > t.y - s && i < t.y + t.h + s;
        }, t.CAR_DX = 150, t.SCALE_MULT = 1, t;
    }();
    e.RaceCamera = o;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = i(0), n = function() {
        function t() {}
        return t.release = function() {
            t.paramsList.splice(0, t.paramsList.length);
            for (var e in t.geom) t.geom[e] && (t.geom[e] = null);
        }, t.EDITED = -1, t.paramsList = [], t.geom = {}, t.geomObj = {}, t.cars = new s.RaceCars(), 
        t.BASE_PHASE = 3, t.MAX_PARTS = 3, t.INVURNABLE_TIME = 2.5, t.DEAD_TIME = .5, 
        t.FLIP = .5, t.WHEELIE_PART = .1, t.ITEM_MIN_DELAY = 0, t.ITEM_DELTA_DELAY = 0, 
        t.BOMB_ITEM_DAMAGE = 2500, t.BOMB_ITEM_RADIUS = 32, t.RC_ITEM_DAMAGE = 2500, 
        t.RC_ITEM_RADIUS = 32, t.prize_kill = 100, t.BOSSES = [ 3, 5, 7, 9 ], t.MAX_TORQUE_MULT = 3, 
        t;
    }();
    e.CarsData = n;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(0), o = i(4), a = i(1), r = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.create(), e;
        }
        return s(e, t), e.get = function() {
            return e.pool.length > 0 ? e.pool.pop() : new e();
        }, e.prototype.create = function(t) {
            void 0 === t && (t = null), this.type = a.ObjectTypes.LANDSCAPE, this.graphic = new n.TrailPart(), 
            this.active = !1, o.MaxGameCore.instance.add(this);
        }, e.prototype.update = function(t) {
            void 0 === t && (t = 0), this.active && (this.graphic.update(t), this.graphic.isPlaying || this.remove());
        }, e.prototype.put = function(t, e) {
            this.graphic.x = t, this.graphic.y = e, this.graphic.visible = !0, this.active = !0, 
            this.graphic.gotoAndPlay(0);
        }, e.prototype.remove = function() {
            this.active && (e.pool[e.pool.length] = this), this.active = !1, this.graphic.visible = !1;
        }, e.prototype.restart = function() {
            this.remove();
        }, e.pool = [], e;
    }(n.GameObject);
    e.TrailPartObject = r;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(5), o = i(3), a = function(t) {
        function e() {
            var e = t.call(this, n.GraphicUtil.game) || this;
            e.anim = null;
            var i = o.AssetsStorage.instance.getByKey("smoke_part"), s = e.game.add.sprite(0, 0, n.GraphicUtil.currentAtlass, i + "0000");
            return s.animations.add(i, Phaser.Animation.generateFrameNames(i, 0, 28, "", 4)), 
            s.anchor.set(.5), e.anim = s.animations.getAnimation(i), e.anim.play(30), 
            e.anim.stop(), e.anim.onComplete.add(e.animationComplete, e), e.addChild(s), 
            e.visible = !1, e;
        }
        return s(e, t), e.prototype.update2 = function(t) {
            void 0 === t && (t = 0), this.anim.isPlaying && (this.x += this.velX * t, 
            this.y += this.velY * t, this.velY += e.GRAVITY_Y * t);
        }, e.prototype.animationComplete = function() {
            this.visible = !1;
        }, e.prototype.emit = function(t, i, s) {
            this.visible = !0, this.x = t, this.y = i, this.velX = e.BASE_VEL * Math.cos(s), 
            this.velY = e.BASE_VEL * Math.sin(s), this.anim.play(30);
        }, e.GRAVITY_Y = -500, e.BASE_VEL = -50, e;
    }(Phaser.Group);
    e.SmokePartClip = a;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(5), o = function(t) {
        function e(e) {
            void 0 === e && (e = 1);
            var i = t.call(this, n.GraphicUtil.game) || this;
            i.anim = null, i.initScale = e;
            var s = "hell_rider_head", o = i.game.add.sprite(0, 0, n.GraphicUtil.currentAtlass, s + "0000");
            return o.animations.add(s, Phaser.Animation.generateFrameNames(s, 0, 10, "", 4)), 
            o.anchor.set(.5), i.anim = o.animations.getAnimation(s), i.anim.play(20), 
            i.anim.stop(), i.anim.onComplete.add(i.animationComplete, i), i.addChild(o), 
            i.visible = !1, i.angle = 180 * Math.random(), i;
        }
        return s(e, t), e.prototype.update2 = function(t) {
            void 0 === t && (t = 0), this.anim.isPlaying && (this.y += this.velY * t, 
            this.scale.set(this.initScale - 10 * t), this.velY += e.GRAVITY_Y * t, 
            this.angle += 1);
        }, e.prototype.animationComplete = function() {
            this.visible = !1, this.scale.set(this.initScale);
        }, e.prototype.emit = function(t, e) {
            this.visible = !0, this.x = t, this.y = e, this.velX = 0, this.velY = 0, 
            this.anim.play(20);
        }, e.GRAVITY_Y = -350, e;
    }(Phaser.Group);
    e.FirePartClip = o;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(0), o = i(3), a = function(t) {
        function e() {
            var e = t.call(this, n.GraphicUtil.game) || this;
            e.anim = null;
            var i = o.AssetsStorage.instance.getByKey("ground_part"), s = e.game.add.sprite(0, 0, n.GraphicUtil.currentAtlass, i + "0000");
            return s.animations.add(i, Phaser.Animation.generateFrameNames(i, 0, 28, "", 4)), 
            s.anchor.set(.5), e.anim = s.animations.getAnimation(i), e.anim.play(30), 
            e.anim.stop(), e.anim.onComplete.add(e.animationComplete, e), e.addChild(s), 
            e.visible = !1, e;
        }
        return s(e, t), e.prototype.update2 = function(t) {
            void 0 === t && (t = 0), this.anim.isPlaying && (this.x += this.velX * t, 
            this.y += this.velY * t, this.velY += e.GRAVITY_Y * t);
        }, e.prototype.animationComplete = function() {
            this.visible = !1;
        }, e.prototype.emit = function(t, e, i, s) {
            this.visible = !0, this.x = t, this.y = e, this.velX = i, this.velY = s, 
            this.anim.play(30);
        }, e.GRAVITY_Y = 500, e;
    }(Phaser.Group);
    e.GroundPartClip = a;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.geom.Ray, o = nape.geom.Vec2, a = nape.phys.Compound, r = i(0), h = i(4), l = i(8), c = i(2), u = i(19), d = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.LONG_FLY_TIME = .1, e.dampingDelta = .99, e._drive = !0, e.ray = new n(o.weak(), o.weak(0, 1)), 
            e.itemId = -1, e.accell = !1, e.smokeTimer = 0, e.wheelieTimer = 0, 
            e.tilt = 0, e.compound = new a(), e;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null), this.space = h.MaxGameCore.instance.getSpace(), 
            this.setParams(t), this.finished = !1, this.boost = new r.BoostEffector(this.frame.body), 
            this.boost.anim = this.frame.graphic.boostAnim, this.restart();
        }, e.prototype.setParams = function(t) {
            this.skinId = t.skinId;
            var e;
            0 === t.wd ? (this.wdWheels = [ this.backWheel.body ], e = this.backWheel.body.shapes.at(0).radius) : 1 === t.wd ? (e = this.frontWheel.body.shapes.at(0).radius, 
            this.wdWheels = [ this.frontWheel.body ]) : (this.wdWheels = [ this.backWheel.body, this.frontWheel.body ], 
            e = Math.max(this.backWheel.body.shapes.at(0).radius, this.frontWheel.body.shapes.at(0).radius)), 
            this.wheelRadius = e;
            var i = 2 * Math.PI * e, s = t.maxSpeed / i;
            this.maxAngularVel = 2 * s * Math.PI, this.accelTorque = t.torque, t.maxTorque > t.torque ? this.deltaTorque = t.maxTorque - t.torque : this.deltaTorque = 0, 
            this.tiltTorque = t.flipTorque, this.frame.maxFlipVel = this.maxTiltSpeed = t.maxFlipSpeed;
        }, e.prototype.restart = function() {
            this.wheelieTimer = 0, this.accell = !1, this.safeId = -1, this.finished = !1, 
            this.maxFlyAngle = this.minFlyAngle = this.startFlyAngle = this.rotation = this.frame.body.rotation, 
            this.fallTime = this.flyTime = 0, this.frame.body.userData.handler = this, 
            this.backWheel.body.userData.handler = this, this.frontWheel.body.userData.handler = this, 
            this.frame.body.userData.graphic = this.frame.graphic, this.backWheel.body.userData.graphicEx = this.backWheel.graphic, 
            this.frontWheel.body.userData.graphicEx = this.frontWheel.graphic, this._drive = !0, 
            this._deadDelay = 0, this.dead = !1, this.itemId = -1, this.setVisible(!0), 
            this.setAlpha(1), this.review(), this.compound.space = this.space;
        }, e.prototype.release = function() {
            this.space = null, this.compound.space = null, this.compound = null, 
            this.frame = null, this.backWheel = null, this.frontWheel = null, this.callbackFinish = null, 
            this.callbackDie = null, this.callbackStunt = null, this.callbackFight = null, 
            this.suspendBack = null, this.suspendBackLocal && this.suspendBackLocal.dispose(), 
            this.suspendBackLocal = null, this.suspendFront = null, this.boost.dispose(), 
            this.boost = null, t.prototype.release.call(this);
        }, Object.defineProperty(e.prototype, "drive", {
            get: function() {
                return this._drive;
            },
            set: function(t) {
                t && !this._drive && (this.frontWheel.startSpin(), this.backWheel.startSpin()), 
                this._drive = t;
            },
            enumerable: !0,
            configurable: !0
        }), e.prototype.addBoost = function(t, e) {
            this.dead || this.boost.add(t, e);
        }, e.prototype.update = function(t) {
            void 0 === t && (t = 0), this.dead && this.driver ? (this.x = this.driver.parts[0].body.position.x, 
            this.y = this.driver.parts[0].body.position.y) : (this.x = this.frame.body.position.x, 
            this.y = this.frame.body.position.y), this.rotation = this.frame.body.rotation;
            var i = this.speed;
            this.speed = this.frame.body.velocity.length, this.speedV = this.frame.body.velocity.y, 
            this.hasGround = this.frame.hasGround || this.backWheel.hasGround || this.frontWheel.hasGround, 
            this.hasGround ? (this.flyTime > this.LONG_FLY_TIME && (this.processLand(), 
            i > 500 && l.default.getInstance().play(c.Sounds.Landing)), this.flyTime = 0, 
            this.fallTime = 0) : (0 === this.flyTime && (this.maxFlyAngle = this.minFlyAngle = this.startFlyAngle = this.rotation), 
            this.rotation > this.maxFlyAngle ? this.maxFlyAngle = this.rotation : this.rotation < this.minFlyAngle && (this.minFlyAngle = this.rotation), 
            this.flyTime += t, this.speedV > 0 ? this.fallTime += t : this.fallTime = 0);
            var s;
            if (this._drive) {
                var n = this.controller.getDrive();
                if (this.applyDrive(t, !1, n), this.finished) this.applyTilt(t, 0); else {
                    var o = this.controller.getTilt();
                    this.applyTilt(t, o);
                }
                if (4 !== this.skinId && (this.controller.accell ? this.smokeTimer -= 2 * t : this.smokeTimer -= t, 
                this.smokeTimer <= 0)) {
                    this.smokeTimer += e.SMOKE_TIME, s = this.frame.graphic;
                    var a = this.frame.body.localPointToWorld(this.frame.localSmokePos), h = .1 * Math.PI;
                    this.controller.accell ? (s.emitSmoke(a.x, a.y, this.rotation - .5 * h + Math.random() * h), 
                    s.emitSmoke(a.x, a.y, this.rotation - .1 * Math.PI + .5 * h + Math.random() * h), 
                    s.emitSmoke(a.x, a.y, this.rotation + .1 * Math.PI + .5 * h + Math.random() * h), 
                    a.dispose()) : (s.emitSmoke(a.x, a.y, this.rotation - .5 * h + Math.random() * h), 
                    a.dispose());
                }
                s = this.frame.graphic, s.emitFire(this.driver.parts[0].body.position.x, this.driver.parts[0].body.position.y), 
                this.updateWheelie(t);
            } else this._deadDelay > 0 && (this._deadDelay -= t, this._deadDelay <= 0 && 9 !== this.skinId && (this._drive = !0, 
            this._deadDelay = 0, this.dead = !1, this.setVisible(!0), this.compound.space = this.space)), 
            this.finished && (this.frontWheel.body.angularVel *= .8, this.backWheel.body.angularVel *= .8);
            if (this.suspendBack) {
                var u = this.frame.body.localPointToWorld(this.suspendBackLocal), d = this.backWheel.body.position.sub(u);
                r.Drawing.setTransform(this.suspendBack.graphic, u.x, u.y, d.angle, NaN, NaN, d.length / this.suspendBackW, 1), 
                d.dispose(), u.dispose();
            }
            this.suspendFront && (this.suspendFront.graphic.x = this.frontWheel.body.position.x, 
            this.suspendFront.graphic.y = this.frontWheel.body.position.y, this.suspendFront.graphic.rotation = (this.suspendFrontAngle + this.frame.body.rotation) % (2 * Math.PI)), 
            this.driver.head && (this.driver.head.trail && this.driver.head.trail.emit(this.driver.head.body.position.x, this.driver.head.body.position.y), 
            this.driver.head.update(t)), this.boost.update(t, this.hasGround);
        }, e.prototype.updateWheelie = function(t) {
            h.MaxGameCore.instance.finished || (this.hasGround ? this.frame.hasGround ? this.wheelieTimer > 0 && this.wheelieComplete() : this.backWheel.hasGround && !this.frontWheel.hasGround || !this.backWheel.hasGround && this.frontWheel.hasGround ? (this.wheelieTimer += t, 
            this.wheelieTimer > 1 && this.callbackWheelie && this.callbackWheelie(this.wheelieTimer, !1)) : this.wheelieTimer > 0 && this.wheelieComplete() : this.wheelieTimer > 0 && this.wheelieComplete());
        }, e.prototype.wheelieComplete = function() {
            this.wheelieTimer > 1 && this.callbackWheelie && this.callbackWheelie(this.wheelieTimer, !0), 
            this.wheelieTimer = 0;
        }, e.prototype.setAlpha = function(t) {
            this.frame.graphic.alpha = this.backWheel.graphic.alpha = this.frontWheel.graphic.alpha = t;
        }, e.prototype.processLand = function() {
            if (!h.MaxGameCore.instance.finished) {
                if (!this.dead && (this.backWheel.hasGround || this.frontWheel.hasGround)) {
                    var t = void 0, e = Math.PI;
                    t = this.startFlyAngle - this.minFlyAngle;
                    var i = t / (2 * Math.PI) >> 0;
                    t -= 2 * i * Math.PI, t >= e && i++;
                    var s = i;
                    t = this.maxFlyAngle - this.startFlyAngle, i = t / (2 * Math.PI) >> 0, 
                    t -= 2 * i * Math.PI, t >= e && i++;
                    var n = i;
                    s > 0 && this.callbackStunt && this.callbackStunt.call(this.callbackContext, s, !0), 
                    n > 0 && this.callbackStunt && this.callbackStunt.call(this.callbackContext, n, !1);
                }
                this.startFlyAngle = this.maxFlyAngle = this.minFlyAngle = this.rotation;
            }
        }, e.prototype.applyDrive = function(t, e, i) {
            var s = !1, n = !1;
            this.finished || (1 === i ? s = !0 : -1 === i && (n = !0));
            var o = this.accelTorque, a = this.maxAngularVel;
            if (this.deltaTorque > 0 && (s || n)) {
                var r = this.speed / this.wheelRadius;
                if (r < a) {
                    var h = void 0, l = .5, c = 2.5, u = 1 / 9, d = 4, p = .5 + 2.5 * r / a;
                    h = (1 / (p * p) - 1 / 9) / (4 - 1 / 9), o = this.accelTorque + h * this.deltaTorque;
                }
            }
            this.frontWheel.brake(n), this.backWheel.brake(n);
            for (var f = this.wdWheels.length, y = a, g = 0; g < f; g++) {
                var m = this.wdWheels[g];
                this.finished ? m.angularVel *= .8 : (s ? (m.angularVel < 0 && (m.angularVel *= .5), 
                m.angularVel < a && m.applyAngularImpulse(t * o / f)) : n ? (m.angularVel > 0 && (m.angularVel *= .5), 
                m.angularVel > -a && m.applyAngularImpulse(-t * o / f)) : e || (m.angularVel *= this.dampingDelta), 
                Math.abs(m.angularVel) < y && (y = Math.abs(m.angularVel)));
            }
        }, e.prototype.applyTilt = function(t, e) {
            this.tilt = e;
            var i = this.frame.body;
            i.torque = e * this.tiltTorque;
            var s = i.angularVel;
            if (s < 0 && s < -this.maxTiltSpeed ? i.angularVel = -this.maxTiltSpeed : s > 0 && s > this.maxTiltSpeed && (i.angularVel = this.maxTiltSpeed), 
            this.driver) {
                var n = e;
                if (0 === n) if (this.hasGround) this.controller.accell && (n = -1); else {
                    var o = this.frame.body.velocity.y;
                    o < -20 ? n = 1 : o > 20 && (n = -1);
                }
                this.driver.move(e, n);
            }
        }, e.prototype.setReviewPos = function(t, e, i) {
            this.safeId = i, this.frame.body.userData.reviewX = t, this.frame.body.userData.reviewY = e;
        }, e.prototype.review = function() {
            h.MaxGameCore.instance.stopAllSounds(), u.default.loadedLevel && (h.MaxGameCore.instance.engineStart = l.default.getInstance().play(c.Sounds.Start)), 
            this.wheelieTimer = 0, this.backWheel.connect(!1), this.frontWheel.connect(!1), 
            this.driver.connectDriver(!1), this.driver.connect(!1), r.NapeUtil.stopBody(this.frame.body), 
            r.NapeUtil.stopBody(this.backWheel.body), r.NapeUtil.stopBody(this.frontWheel.body), 
            this.driver.stop(), this.frame.review(), this.startFlyAngle = this.maxFlyAngle = this.minFlyAngle = this.rotation = this.frame.body.rotation;
            var t = o.get(-this.frame.wheelBackDx, this.frame.wheelDy), e = this.frame.body.localPointToWorld(t);
            this.backWheel.body.position.set(e), e.dispose(), t.setxy(this.frame.wheelFrontDx, this.frame.wheelDy), 
            e = this.frame.body.localPointToWorld(t), this.frontWheel.body.position.set(e), 
            e.dispose(), t.dispose(), this.driver.review(this.frame.body.position), 
            this.backWheel.connect(!0), this.frontWheel.connect(!0), this.driver.connectDriver(!0), 
            this.driver.connect(!0), this.driver.activateMirrorParts(!1), this.dead = !1, 
            this._drive = !0, this.boost.restart();
        }, e.prototype.setVisible = function(t) {
            this.frame.graphic.visible = this.backWheel.graphic.visible = this.frontWheel.graphic.visible = t;
        }, e.prototype.processFinish = function(t) {
            this.wheelieComplete(), this._drive = !1, this.finished = !0, this.applyTilt(0, 0), 
            h.MaxGameCore.instance.processFinish();
        }, e.SMOKE_TIME = .2, e;
    }(r.GameObject);
    e.CarObject = d;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(0), o = i(1), a = i(6), r = i(3), h = function(t) {
        function e(e) {
            var i = t.call(this) || this;
            return i.type = e ? o.ObjectTypes.LANDSCAPE : o.ObjectTypes.FRONT, i;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null);
            var e = t.className;
            0 !== n.RacesData.map.settings.theme && 2 !== n.RacesData.map.settings.theme || (this.type = o.ObjectTypes.LANDSCAPE_BACK, 
            0 === e.indexOf("Dec") && Number(e.slice(3, e.length)) <= 7 && (this.type = o.ObjectTypes.FRONT));
            var i = e.indexOf("_dup");
            i >= 0 && (e = e.substring(0, i));
            var s = r.AssetsStorage.instance.getByKey(e);
            if (s) {
                var h = s + "0000";
                if (this.graphic = n.GraphicUtil.game.add.sprite(0, 0, n.GraphicUtil.currentAtlass, h), 
                n.Drawing.setTransform(this.graphic, t.params.x, t.params.y, a.default.TO_RAD * t.params.rotation, 0, 0, t.params.scaleX, t.params.scaleY), 
                this.graphic.anchor.set(.5), 0 === h.indexOf("Sign") && "SignPillar0000" !== h && (this.type = o.ObjectTypes.LANDSCAPE), 
                "Dec120000" === h) {
                    var l = this.graphic;
                    l.animations.add(e, Phaser.Animation.generateFrameNames(e, 0, 22, "", 4)), 
                    l.anchor.set(.5, .7);
                    var c = l.animations.getAnimation(e);
                    c.frameTotal > 0 && c.play(30, !0);
                }
            }
        }, e;
    }(n.GameObject);
    e.DecorObject = h;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.phys.BodyType, o = i(0), a = i(1), r = i(5), h = i(7), l = i(3), c = function(t) {
        function e(e, i) {
            var s = t.call(this) || this;
            return s.id = e, s.parentKey = i, s;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null), this.type = a.ObjectTypes.LANDSCAPE;
            var e = l.AssetsStorage.instance, i = this.parentKey + this.id.toString();
            this.graphic = r.GraphicUtil.createImage(0, 0, 0, i), this.body = o.NapeUtil.createCircleBody(n.DYNAMIC, h.Filters.NOTHING, !1, 4), 
            this.body.userData.graphicEx = this.graphic;
        }, e.prototype.restart = function() {
            this.killTweenLite(), this.body.space = null, this.graphic.visible = !1;
        }, e.prototype.release = function() {
            this.killTweenLite(), t.prototype.release.call(this);
        }, e.prototype.activate = function(t, e, i) {
            this.killTweenLite(), o.NapeUtil.stopBody(this.body), this.tweenLite = r.GraphicUtil.game.add.tween(this), 
            this.tweenLite.to({
                x: 100
            }, 5e3), this.tweenLite.start(), this.tweenLite.onComplete.addOnce(this.deactivate, this, 0, this), 
            this.body.position = t, this.body.rotation = e, this.body.space = o.NapePhysics.space, 
            this.graphic.visible = !0;
        }, e.prototype.killTweenLite = function() {
            this.tweenLite && (this.tweenLite.onComplete.removeAll(), this.tweenLite = null);
        }, e.prototype.deactivate = function(t) {
            t.restart();
        }, e;
    }(o.GameObject);
    e.GlassBlockPart = c;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = nape.geom.GeomPoly, n = nape.geom.GeomPolyList, o = nape.geom.Vec2, a = nape.phys.Body, r = nape.phys.BodyType, h = nape.shape.Polygon, l = i(6), c = i(0), u = function() {
        function t() {}
        return t.createGroundBody = function(e) {
            var i = e.params.x, s = e.params.y, n = e.params.vertices, h = n.length, u = NaN, d = NaN, p = null != e.params.thick ? e.params.thick : 128, f = e.params.direction * l.default.TO_RAD, y = e.params.directed, g = c.Materials.GROUND, m = new a(r.STATIC, o.weak(i, s));
            m.cbTypes.add(c.CbTypes.GROUND);
            var v, b = n[0];
            v = [ b ];
            for (var x, _ = 1; _ < h; _++) {
                b = n[_];
                var w = v[v.length - 1], P = v.length;
                if (1 === P) v[P] = b, x = o.weak(b.x - w.x, b.y - w.y).angle, isNaN(u) && (u = x + .5 * Math.PI); else {
                    var C = o.weak(b.x - w.x, b.y - w.y).angle;
                    if (l.default.normalizeAngle(C - x) < 0) {
                        if (!y) {
                            var T = o.fromPolar(1, x), S = o.fromPolar(1, C);
                            d = T.sub(S, !0).angle, T.dispose(), S.dispose();
                        }
                        t.addGroundShape(m, v, f, y, u, d, g, p), u = d, v = [ w, b ];
                    } else v[v.length] = b;
                    x = C;
                }
            }
            return t.addGroundShape(m, v, f, y, u, x + .5 * Math.PI, g, p), 0 === m.shapes.length ? null : (m.align(), 
            m);
        }, t.addGroundShape = function(e, i, n, a, r, l, u, d) {
            var p = [], f = i.length, y;
            for (y = 0; y < f; y++) {
                var g = i[y];
                if (null === g) return;
                var m = o.get(g.x, g.y);
                0 === y && (p[p.length] = a ? o.get(m.x + Math.cos(n) * d, m.y + Math.sin(n) * d) : o.get(m.x + Math.cos(r) * d, m.y + Math.sin(r) * d)), 
                p[p.length] = m, y === f - 1 && (p[p.length] = a ? o.get(m.x + Math.cos(n) * d, m.y + Math.sin(n) * d) : o.get(m.x + Math.cos(l) * d, m.y + Math.sin(l) * d));
            }
            var v = s.get(p), b;
            if (v.isConvex()) b = new h(p, u, c.Filters.GROUND), e.shapes.add(b); else for (v.convexDecomposition(!1, t.geomPolyList); !t.geomPolyList.empty(); ) v = t.geomPolyList.pop(), 
            v.isConvex() && (b = new h(v, u, c.Filters.GROUND), e.shapes.add(b));
            for (v.dispose(), f = p.length, y = 0; y < f; y++) p[y].dispose();
            e.userData.isGround = !0;
        }, t.geomPolyList = new n(), t;
    }();
    e.PhysicUtil = u;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.phys.BodyType, o = i(0), a = i(1), r = i(7), h = i(6), l = i(5), c = i(11), u = i(9), d = i(4), p = i(3), f = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.activeOnStart = !0, e;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null), this.type = a.ObjectTypes.OBJECT, null !== t.params.id && (this.id = t.params.id), 
            this.safeId = t.params.safeId;
            var i = p.AssetsStorage.instance, s = t.className, d = i.getByKey(s + "_data"), f = t.params, y = f.x, g = f.y, m = t.params.rotation * h.default.TO_RAD, v = r.Filters.GROUND;
            "reg" === d.shape ? this.body = o.NapeUtil.createRegularBody(n.DYNAMIC, v, !1, d.w, d.h, 8, y, g, m, null, u.Materials.DEFAULT) : "rect" === d.shape ? this.body = o.NapeUtil.createRectBodyWH(n.DYNAMIC, v, !1, d.w, d.h, y, g, m, null, u.Materials.DEFAULT) : "circ" === d.shape && (this.body = o.NapeUtil.createCircleBody(n.DYNAMIC, v, !1, .5 * d.w, y, g, m, null, u.Materials.DEFAULT));
            var b = s.indexOf("Candy") > 0 || s.indexOf("Bone") > 0;
            this.graphic = b ? l.GraphicUtil.createImageWithObj(f, i.getByKey(e.CANDIES[e.CANDIES_COUNT * Math.random() >> 0])) : l.GraphicUtil.createImageWithObj(f, i.getByKey(s)), 
            o.NapeUtil.setupStartPos(this.body), this.body.userData.graphicEx = this.graphic, 
            s.indexOf("Barrel") >= 0 && this.body.cbTypes.add(c.CbTypes.BARREL), 
            0 === s.indexOf("Removed") && this.body.cbTypes.add(c.CbTypes.WOOD), 
            (b || 0 === s.indexOf("Plank")) && (this.body.userData.isGround = !0, 
            b && (this.body.userData.isPT = !0)), !1 === t.params.active ? this.activeOnStart = !1 : this.activeOnStart = !0;
        }, e.prototype.restart = function() {
            o.NapeUtil.stopBody(this.body), o.NapeUtil.resetStartPos(this.body), 
            this.activeOnStart || (this.graphic.x = this.body.position.x, this.graphic.y = this.body.position.y, 
            this.graphic.rotation = this.body.rotation, this.activate(!1));
        }, e.prototype.review = function() {
            this.restart();
        }, e.prototype.activate = function(t) {
            void 0 === t && (t = !0);
            var e, i;
            if (t) for (this.body.space = d.MaxGameCore.instance.getSpace(), e = this.body.constraints.iterator(); e.hasNext(); ) i = e.next(), 
            i.active = !0; else {
                for (e = this.body.constraints.iterator(); e.hasNext(); ) i = e.next(), 
                i.active = !1, i.userData.skipActive = !0;
                this.body.space = null;
            }
        }, e.prototype.isActive = function() {
            return this.activeOnStart;
        }, e.CANDIES = [ "PlankBone", "PlankCandy", "PlankCandy0", "PlankCandy1" ], 
        e.CANDIES_COUNT = 4, e;
    }(o.GameObject);
    e.DynamicBodyObject = f;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t(t) {
            this.accell = !1, this.brake = !1, this.car = t;
        }
        return t.prototype.getBoost = function() {
            return !1;
        }, t.prototype.getDrive = function() {
            return 0;
        }, t.prototype.getTilt = function() {
            return 0;
        }, t.prototype.getUseItem = function() {
            return !1;
        }, t.prototype.dispose = function() {
            this.car = null;
        }, t;
    }();
    e.CarController = s;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0, i(13), i(10);
    var n = i(2), o = i(27), a = i(16), r = i(31), h = function(t) {
        function e() {
            var i = t.call(this) || this;
            return i.name = e.Name, i.bike = null, i.logo = null, i.google_btn = null, 
            i.apple_btn = null, i.wait = null, i.mainParent = null, i;
        }
        return s(e, t), e.prototype.preload = function() {
            t.prototype.preload.call(this), this.game.load.onFileComplete.add(this.fileComplete, this), 
            o.default.getInstance().checkDomain(document.URL.split("//")[1].split("/")[0]) ? this.preloadSplash() : this.preloadLock();
        }, e.prototype.init = function() {
            t.prototype.init.call(this), this.mainParent = this.game.add.group(), 
            this.mainParent.x = this.game.width / 2, this.mainParent.y = this.game.height / 2, 
            this.setPauseViewCar(this.mainParent);
        }, e.prototype.preloadLock = function() {}, e.prototype.preloadSplash = function() {}, 
        e.prototype.createLock = function() {}, e.prototype.opensitelockLink = function() {
            window.open("http://" + o.default.getInstance().getUrlLock(), "_blank");
        }, e.prototype.createSplash = function() {}, e.prototype.nextMethod = function() {
            var t = this.game.add.tween(this.logo);
            t.to({
                alpha: 0
            }, 660, Phaser.Easing.Linear.None, !1, 4e3), t.onComplete.add(function() {
                new a.default(this.game, 0, r.default.Name);
            }, this), t.start();
        }, e.prototype.onGoogle = function() {
            // window.open(o.default.getInstance().getUrl(o.default.Google), "_blank");
        }, e.prototype.onApple = function() {
            // window.open(o.default.getInstance().getUrl(o.default.Apple), "_blank");
        }, e.prototype.fileComplete = function(t, e, i, s, n) {
            100 === t && this.game.load.onFileComplete.removeAll();
        }, e.prototype.setPauseViewCar = function(t) {
            null !== this.bike ? (this.bike.destroy(), this.bike = this.game.add.group(t)) : this.bike = this.game.add.group(t), 
            this.bike.x = 0, this.bike.y = 10;
        }, e.prototype.create = function() {
            t.prototype.create.call(this), o.default.getInstance().checkDomain(document.URL.split("//")[1].split("/")[0]) ? this.createSplash() : this.createLock();
        }, e.prototype.resize = function() {
            var e = 1;
            e = this.game.width / n.Constants.WIDTH, e = e > 1 ? 1 : e, this.mainParent && (this.mainParent.x = this.game.width / 2, 
            this.mainParent.y = this.game.height / 2), this.wait && this.wait.position.set(this.game.width / 2, this.game.height / 2), 
            t.prototype.resize.call(this);
        }, e.prototype.shutdown = function() {
            t.prototype.shutdown.call(this);
        }, e.Name = "sitelock", e;
    }(Phaser.State);
    e.default = h;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0, i(58), i(13), i(10);
    var n = i(63), o = i(64), a = i(31), r = i(56), h = i(36), l = i(12), c = i(24), u;
    !function(t) {
        var e = function(t) {
            function e() {
                var e = t.call(this, {
                    enableDebug: !1,
                    width: 720,
                    height: 480,
                    renderer: Phaser.AUTO,
                    parent: "content",
                    transparent: !0,
                    antialias: !0,
                    preserveDrawingBuffer: !1,
                    physicsConfig: null,
                    seed: "",
                    state: null,
                    forceSetTimeOut: !1
                }) || this;
                return e.clearBeforeRender = !1, Phaser.Device.whenReady(function() {
                    l.default.isDesktop = e.device.desktop, e._isPad() && (l.default.isDesktop = !1), 
                    e.stage.disableVisibilityChange = !0;
                    var t = l.default.isDesktop ? "click" : "touchstart";
                    document.getElementById("content").addEventListener(t, function(t) {
                        e.gameResumed(t), window.focus();
                    }), c.default.getInstance().init(e), document.getElementById("content").addEventListener("SDK_GAME_START", function(t) {
                        e.adsResume();
                    }), document.getElementById("content").addEventListener("SDK_GAME_PAUSE", function(t) {
                        e.adsPause();
                    });
                }), e.state.add("game", {
                    create: e.stateCreator.bind(e),
                    preload: e.statePreloader.bind(e)
                }, !0), e;
            }
            return s(e, t), e.prototype._isPad = function() {
                var t = -1 !== navigator.userAgent.toLowerCase().indexOf("ipad");
                return !!(!t && navigator.userAgent.match(/Mac/) && navigator.maxTouchPoints && navigator.maxTouchPoints > 2) || t;
            }, e.prototype.statePreloader = function() {}, e.prototype.stateCreator = function() {
                var t = this;
                this.plugins.add(PhaserSuperStorage.StoragePlugin),
                this.storage.forcePromises = !0, this.state.add(o.Boot.Name, o.Boot, !1), 
                this.state.add(a.default.Name, a.default, !1), this.state.add(r.default.Name, r.default, !1), 
                this.state.add(o.Menu.Name, o.Menu, !1), this.state.add(o.Garage.Name, o.Garage, !1), 
                this.state.add(o.ChooseZone.Name, o.ChooseZone, !1), this.state.add(o.Gameplay.Name, o.Gameplay, !1);
                var e = function() {
                    t.recursiveUpdateText(t.stage);
                };
                n.load({
                    custom: {
                        families: [ "Aller Display", "CfCrackBold", "Impact" ],
                        urls: [ "assets/css/AllerDisplay.css", "assets/css/CfCrackBold.css", "assets/css/impact.css" ]
                    },
                    active: e,
                    inactive: e
                }), this.state.start(o.Boot.Name), this.state.remove("game");
            }, e.prototype.recursiveUpdateText = function(t) {
                var e = this;
                t instanceof Phaser.Text && (t.dirty = !0), t.children && t.children.length > 0 && t.children.forEach(function(t) {
                    e.recursiveUpdateText(t);
                });
            }, e.prototype.adsResume = function() {
                this.sound.mute = !1, o.Gameplay.isAdsPause = !1, this.gameResumed(null), 
                window.focus();
            }, e.prototype.adsPause = function() {
                this.sound.mute = !0, o.Gameplay.isAdsPause = !0, h.default.instance.signalPause && h.default.instance.signalPause.dispatch();
            }, e;
        }(Phaser.Game);
        t.Game = e;
    }(u || (u = {})), new u.Game();
}, function(t, e, i) {
    (function(e) {
        t.exports = e.p2 = i(59);
    }).call(e, i(29));
}, "", "", "", function(t, e) {
    function i() {
        throw new Error("setTimeout has not been defined");
    }
    function s() {
        throw new Error("clearTimeout has not been defined");
    }
    function n(t) {
        if (u === setTimeout) return setTimeout(t, 0);
        if ((u === i || !u) && setTimeout) return u = setTimeout, setTimeout(t, 0);
        try {
            return u(t, 0);
        } catch (e) {
            try {
                return u.call(null, t, 0);
            } catch (e) {
                return u.call(this, t, 0);
            }
        }
    }
    function o(t) {
        if (d === clearTimeout) return clearTimeout(t);
        if ((d === s || !d) && clearTimeout) return d = clearTimeout, clearTimeout(t);
        try {
            return d(t);
        } catch (e) {
            try {
                return d.call(null, t);
            } catch (e) {
                return d.call(this, t);
            }
        }
    }
    function a() {
        f && y && (f = !1, y.length ? p = y.concat(p) : g = -1, p.length && r());
    }
    function r() {
        if (!f) {
            var t = n(a);
            f = !0;
            for (var e = p.length; e; ) {
                for (y = p, p = []; ++g < e; ) y && y[g].run();
                g = -1, e = p.length;
            }
            y = null, f = !1, o(t);
        }
    }
    function h(t, e) {
        this.fun = t, this.array = e;
    }
    function l() {}
    var c = t.exports = {}, u, d;
    !function() {
        try {
            u = "function" == typeof setTimeout ? setTimeout : i;
        } catch (t) {
            u = i;
        }
        try {
            d = "function" == typeof clearTimeout ? clearTimeout : s;
        } catch (t) {
            d = s;
        }
    }();
    var p = [], f = !1, y, g = -1;
    c.nextTick = function(t) {
        var e = new Array(arguments.length - 1);
        if (arguments.length > 1) for (var i = 1; i < arguments.length; i++) e[i - 1] = arguments[i];
        p.push(new h(t, e)), 1 !== p.length || f || n(r);
    }, h.prototype.run = function() {
        this.fun.apply(null, this.array);
    }, c.title = "browser", c.browser = !0, c.env = {}, c.argv = [], c.version = "", 
    c.versions = {}, c.on = l, c.addListener = l, c.once = l, c.off = l, c.removeListener = l, 
    c.removeAllListeners = l, c.emit = l, c.prependListener = l, c.prependOnceListener = l, 
    c.listeners = function(t) {
        return [];
    }, c.binding = function(t) {
        throw new Error("process.binding is not supported");
    }, c.cwd = function() {
        return "/";
    }, c.chdir = function(t) {
        throw new Error("process.chdir is not supported");
    }, c.umask = function() {
        return 0;
    };
}, function(t, e, i) {
    var s;
    !function() {
        function n(t, e, i) {
            return t.call.apply(t.bind, arguments);
        }
        function o(t, e, i) {
            if (!t) throw Error();
            if (2 < arguments.length) {
                var s = Array.prototype.slice.call(arguments, 2);
                return function() {
                    var i = Array.prototype.slice.call(arguments);
                    return Array.prototype.unshift.apply(i, s), t.apply(e, i);
                };
            }
            return function() {
                return t.apply(e, arguments);
            };
        }
        function a(t, e, i) {
            return a = Function.prototype.bind && -1 != Function.prototype.bind.toString().indexOf("native code") ? n : o, 
            a.apply(null, arguments);
        }
        function r(t, e) {
            this.a = t, this.o = e || t, this.c = this.o.document;
        }
        function h(t, e, i, s) {
            if (e = t.c.createElement(e), i) for (var n in i) i.hasOwnProperty(n) && ("style" == n ? e.style.cssText = i[n] : e.setAttribute(n, i[n]));
            return s && e.appendChild(t.c.createTextNode(s)), e;
        }
        function l(t, e, i) {
            t = t.c.getElementsByTagName(e)[0], t || (t = document.documentElement), 
            t.insertBefore(i, t.lastChild);
        }
        function c(t) {
            t.parentNode && t.parentNode.removeChild(t);
        }
        function u(t, e, i) {
            e = e || [], i = i || [];
            for (var s = t.className.split(/\s+/), n = 0; n < e.length; n += 1) {
                for (var o = !1, a = 0; a < s.length; a += 1) if (e[n] === s[a]) {
                    o = !0;
                    break;
                }
                o || s.push(e[n]);
            }
            for (e = [], n = 0; n < s.length; n += 1) {
                for (o = !1, a = 0; a < i.length; a += 1) if (s[n] === i[a]) {
                    o = !0;
                    break;
                }
                o || e.push(s[n]);
            }
            t.className = e.join(" ").replace(/\s+/g, " ").replace(/^\s+|\s+$/, "");
        }
        function d(t, e) {
            for (var i = t.className.split(/\s+/), s = 0, n = i.length; s < n; s++) if (i[s] == e) return !0;
            return !1;
        }
        function p(t) {
            return t.o.location.hostname || t.a.location.hostname;
        }
        function f(t, e, i) {
            function s() {
                r && n && o && (r(a), r = null);
            }
            e = h(t, "link", {
                rel: "stylesheet",
                href: e,
                media: "all"
            });
            var n = !1, o = !0, a = null, r = i || null;
            ot ? (e.onload = function() {
                n = !0, s();
            }, e.onerror = function() {
                n = !0, a = Error("Stylesheet failed to load"), s();
            }) : setTimeout(function() {
                n = !0, s();
            }, 0), l(t, "head", e);
        }
        function y(t, e, i, s) {
            var n = t.c.getElementsByTagName("head")[0];
            if (n) {
                var o = h(t, "script", {
                    src: e
                }), a = !1;
                return o.onload = o.onreadystatechange = function() {
                    a || this.readyState && "loaded" != this.readyState && "complete" != this.readyState || (a = !0, 
                    i && i(null), o.onload = o.onreadystatechange = null, "HEAD" == o.parentNode.tagName && n.removeChild(o));
                }, n.appendChild(o), setTimeout(function() {
                    a || (a = !0, i && i(Error("Script load timeout")));
                }, s || 5e3), o;
            }
            return null;
        }
        function g() {
            this.a = 0, this.c = null;
        }
        function m(t) {
            return t.a++, function() {
                t.a--, b(t);
            };
        }
        function v(t, e) {
            t.c = e, b(t);
        }
        function b(t) {
            0 == t.a && t.c && (t.c(), t.c = null);
        }
        function x(t) {
            this.a = t || "-";
        }
        function _(t, e) {
            this.c = t, this.f = 4, this.a = "n";
            var i = (e || "n4").match(/^([nio])([1-9])$/i);
            i && (this.a = i[1], this.f = parseInt(i[2], 10));
        }
        function w(t) {
            return T(t) + " " + t.f + "00 300px " + P(t.c);
        }
        function P(t) {
            var e = [];
            t = t.split(/,\s*/);
            for (var i = 0; i < t.length; i++) {
                var s = t[i].replace(/['"]/g, "");
                -1 != s.indexOf(" ") || /^\d/.test(s) ? e.push("'" + s + "'") : e.push(s);
            }
            return e.join(",");
        }
        function C(t) {
            return t.a + t.f;
        }
        function T(t) {
            var e = "normal";
            return "o" === t.a ? e = "oblique" : "i" === t.a && (e = "italic"), 
            e;
        }
        function S(t) {
            var e = 4, i = "n", s = null;
            return t && ((s = t.match(/(normal|oblique|italic)/i)) && s[1] && (i = s[1].substr(0, 1).toLowerCase()), 
            (s = t.match(/([1-9]00|normal|bold)/i)) && s[1] && (/bold/i.test(s[1]) ? e = 7 : /[1-9]00/.test(s[1]) && (e = parseInt(s[1].substr(0, 1), 10)))), 
            i + e;
        }
        function A(t, e) {
            this.c = t, this.f = t.o.document.documentElement, this.h = e, this.a = new x("-"), 
            this.j = !1 !== e.events, this.g = !1 !== e.classes;
        }
        function E(t) {
            t.g && u(t.f, [ t.a.c("wf", "loading") ]), M(t, "loading");
        }
        function I(t) {
            if (t.g) {
                var e = d(t.f, t.a.c("wf", "active")), i = [], s = [ t.a.c("wf", "loading") ];
                e || i.push(t.a.c("wf", "inactive")), u(t.f, i, s);
            }
            M(t, "inactive");
        }
        function M(t, e, i) {
            t.j && t.h[e] && (i ? t.h[e](i.c, C(i)) : t.h[e]());
        }
        function O() {
            this.c = {};
        }
        function R(t, e, i) {
            var s = [], n;
            for (n in e) if (e.hasOwnProperty(n)) {
                var o = t.c[n];
                o && s.push(o(e[n], i));
            }
            return s;
        }
        function B(t, e) {
            this.c = t, this.f = e, this.a = h(this.c, "span", {
                "aria-hidden": "true"
            }, this.f);
        }
        function L(t) {
            l(t.c, "body", t.a);
        }
        function D(t) {
            return "display:block;position:absolute;top:-9999px;left:-9999px;font-size:300px;width:auto;height:auto;line-height:normal;margin:0;padding:0;font-variant:normal;white-space:nowrap;font-family:" + P(t.c) + ";font-style:" + T(t) + ";font-weight:" + t.f + "00;";
        }
        function k(t, e, i, s, n, o) {
            this.g = t, this.j = e, this.a = s, this.c = i, this.f = n || 3e3, this.h = o || void 0;
        }
        function F(t, e, i, s, n, o, a) {
            this.v = t, this.B = e, this.c = i, this.a = s, this.s = a || "BESbswy", 
            this.f = {}, this.w = n || 3e3, this.u = o || null, this.m = this.j = this.h = this.g = null, 
            this.g = new B(this.c, this.s), this.h = new B(this.c, this.s), this.j = new B(this.c, this.s), 
            this.m = new B(this.c, this.s), t = new _(this.a.c + ",serif", C(this.a)), 
            t = D(t), this.g.a.style.cssText = t, t = new _(this.a.c + ",sans-serif", C(this.a)), 
            t = D(t), this.h.a.style.cssText = t, t = new _("serif", C(this.a)), 
            t = D(t), this.j.a.style.cssText = t, t = new _("sans-serif", C(this.a)), 
            t = D(t), this.m.a.style.cssText = t, L(this.g), L(this.h), L(this.j), 
            L(this.m);
        }
        function G() {
            if (null === rt) {
                var t = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(window.navigator.userAgent);
                rt = !!t && (536 > parseInt(t[1], 10) || 536 === parseInt(t[1], 10) && 11 >= parseInt(t[2], 10));
            }
            return rt;
        }
        function U(t, e, i) {
            for (var s in at) if (at.hasOwnProperty(s) && e === t.f[at[s]] && i === t.f[at[s]]) return !0;
            return !1;
        }
        function N(t) {
            var e = t.g.a.offsetWidth, i = t.h.a.offsetWidth, s;
            (s = e === t.f.serif && i === t.f["sans-serif"]) || (s = G() && U(t, e, i)), 
            s ? nt() - t.A >= t.w ? G() && U(t, e, i) && (null === t.u || t.u.hasOwnProperty(t.a.c)) ? W(t, t.v) : W(t, t.B) : j(t) : W(t, t.v);
        }
        function j(t) {
            setTimeout(a(function() {
                N(this);
            }, t), 50);
        }
        function W(t, e) {
            setTimeout(a(function() {
                c(this.g.a), c(this.h.a), c(this.j.a), c(this.m.a), e(this.a);
            }, t), 0);
        }
        function X(t, e, i) {
            this.c = t, this.a = e, this.f = 0, this.m = this.j = !1, this.s = i;
        }
        function H(t) {
            0 == --t.f && t.j && (t.m ? (t = t.a, t.g && u(t.f, [ t.a.c("wf", "active") ], [ t.a.c("wf", "loading"), t.a.c("wf", "inactive") ]), 
            M(t, "active")) : I(t.a));
        }
        function V(t) {
            this.j = t, this.a = new O(), this.h = 0, this.f = this.g = !0;
        }
        function Y(t, e, i, s, n) {
            var o = 0 == --t.h;
            (t.f || t.g) && setTimeout(function() {
                var t = n || null, r = s || null || {};
                if (0 === i.length && o) I(e.a); else {
                    e.f += i.length, o && (e.j = o);
                    var h, l = [];
                    for (h = 0; h < i.length; h++) {
                        var c = i[h], d = r[c.c], p = e.a, f = c;
                        if (p.g && u(p.f, [ p.a.c("wf", f.c, C(f).toString(), "loading") ]), 
                        M(p, "fontloading", f), p = null, null === ht) if (window.FontFace) {
                            var f = /Gecko.*Firefox\/(\d+)/.exec(window.navigator.userAgent), y = /OS X.*Version\/10\..*Safari/.exec(window.navigator.userAgent) && /Apple/.exec(window.navigator.vendor);
                            ht = f ? 42 < parseInt(f[1], 10) : !y;
                        } else ht = !1;
                        p = ht ? new k(a(e.g, e), a(e.h, e), e.c, c, e.s, d) : new F(a(e.g, e), a(e.h, e), e.c, c, e.s, t, d), 
                        l.push(p);
                    }
                    for (h = 0; h < l.length; h++) l[h].start();
                }
            }, 0);
        }
        function q(t, e, i) {
            var s = [], n = i.timeout;
            E(e);
            var s = R(t.a, i, t.c), o = new X(t.c, e, n);
            for (t.h = s.length, e = 0, i = s.length; e < i; e++) s[e].load(function(e, i, s) {
                Y(t, o, e, i, s);
            });
        }
        function z(t, e) {
            this.c = t, this.a = e;
        }
        function K(t, e) {
            this.c = t, this.a = e;
        }
        function J(t, e) {
            this.c = t || lt, this.a = [], this.f = [], this.g = e || "";
        }
        function Z(t, e) {
            for (var i = e.length, s = 0; s < i; s++) {
                var n = e[s].split(":");
                3 == n.length && t.f.push(n.pop());
                var o = "";
                2 == n.length && "" != n[1] && (o = ":"), t.a.push(n.join(o));
            }
        }
        function Q(t) {
            if (0 == t.a.length) throw Error("No fonts to load!");
            if (-1 != t.c.indexOf("kit=")) return t.c;
            for (var e = t.a.length, i = [], s = 0; s < e; s++) i.push(t.a[s].replace(/ /g, "+"));
            return e = t.c + "?family=" + i.join("%7C"), 0 < t.f.length && (e += "&subset=" + t.f.join(",")), 
            0 < t.g.length && (e += "&text=" + encodeURIComponent(t.g)), e;
        }
        function $(t) {
            this.f = t, this.a = [], this.c = {};
        }
        function tt(t) {
            for (var e = t.f.length, i = 0; i < e; i++) {
                var s = t.f[i].split(":"), n = s[0].replace(/\+/g, " "), o = [ "n4" ];
                if (2 <= s.length) {
                    var a, r = s[1];
                    if (a = [], r) for (var r = r.split(","), h = r.length, l = 0; l < h; l++) {
                        var c;
                        if (c = r[l], c.match(/^[\w-]+$/)) {
                            var u = pt.exec(c.toLowerCase());
                            if (null == u) c = ""; else {
                                if (c = u[2], c = null == c || "" == c ? "n" : dt[c], 
                                null == (u = u[1]) || "" == u) u = "4"; else var d = ut[u], u = d || (isNaN(u) ? "4" : u.substr(0, 1));
                                c = [ c, u ].join("");
                            }
                        } else c = "";
                        c && a.push(c);
                    }
                    0 < a.length && (o = a), 3 == s.length && (s = s[2], a = [], 
                    s = s ? s.split(",") : a, 0 < s.length && (s = ct[s[0]]) && (t.c[n] = s));
                }
                for (t.c[n] || (s = ct[n]) && (t.c[n] = s), s = 0; s < o.length; s += 1) t.a.push(new _(n, o[s]));
            }
        }
        function et(t, e) {
            this.c = t, this.a = e;
        }
        function it(t, e) {
            this.c = t, this.a = e;
        }
        function st(t, e) {
            this.c = t, this.f = e, this.a = [];
        }
        var nt = Date.now || function() {
            return +new Date();
        }, ot = !!window.FontFace;
        x.prototype.c = function(t) {
            for (var e = [], i = 0; i < arguments.length; i++) e.push(arguments[i].replace(/[\W_]+/g, "").toLowerCase());
            return e.join(this.a);
        }, k.prototype.start = function() {
            var t = this.c.o.document, e = this, i = nt(), s = new Promise(function(s, n) {
                function o() {
                    nt() - i >= e.f ? n() : t.fonts.load(w(e.a), e.h).then(function(t) {
                        1 <= t.length ? s() : setTimeout(o, 25);
                    }, function() {
                        n();
                    });
                }
                o();
            }), n = null, o = new Promise(function(t, i) {
                n = setTimeout(i, e.f);
            });
            Promise.race([ o, s ]).then(function() {
                n && (clearTimeout(n), n = null), e.g(e.a);
            }, function() {
                e.j(e.a);
            });
        };
        var at = {
            D: "serif",
            C: "sans-serif"
        }, rt = null;
        F.prototype.start = function() {
            this.f.serif = this.j.a.offsetWidth, this.f["sans-serif"] = this.m.a.offsetWidth, 
            this.A = nt(), N(this);
        };
        var ht = null;
        X.prototype.g = function(t) {
            var e = this.a;
            e.g && u(e.f, [ e.a.c("wf", t.c, C(t).toString(), "active") ], [ e.a.c("wf", t.c, C(t).toString(), "loading"), e.a.c("wf", t.c, C(t).toString(), "inactive") ]), 
            M(e, "fontactive", t), this.m = !0, H(this);
        }, X.prototype.h = function(t) {
            var e = this.a;
            if (e.g) {
                var i = d(e.f, e.a.c("wf", t.c, C(t).toString(), "active")), s = [], n = [ e.a.c("wf", t.c, C(t).toString(), "loading") ];
                i || s.push(e.a.c("wf", t.c, C(t).toString(), "inactive")), u(e.f, s, n);
            }
            M(e, "fontinactive", t), H(this);
        }, V.prototype.load = function(t) {
            this.c = new r(this.j, t.context || this.j), this.g = !1 !== t.events, 
            this.f = !1 !== t.classes, q(this, new A(this.c, t), t);
        }, z.prototype.load = function(t) {
            function e() {
                if (o["__mti_fntLst" + s]) {
                    var i = o["__mti_fntLst" + s](), n = [], a;
                    if (i) for (var r = 0; r < i.length; r++) {
                        var h = i[r].fontfamily;
                        void 0 != i[r].fontStyle && void 0 != i[r].fontWeight ? (a = i[r].fontStyle + i[r].fontWeight, 
                        n.push(new _(h, a))) : n.push(new _(h));
                    }
                    t(n);
                } else setTimeout(function() {
                    e();
                }, 50);
            }
            var i = this, s = i.a.projectId, n = i.a.version;
            if (s) {
                var o = i.c.o;
                y(this.c, (i.a.api || "https://fast.fonts.net/jsapi") + "/" + s + ".js" + (n ? "?v=" + n : ""), function(n) {
                    n ? t([]) : (o["__MonotypeConfiguration__" + s] = function() {
                        return i.a;
                    }, e());
                }).id = "__MonotypeAPIScript__" + s;
            } else t([]);
        }, K.prototype.load = function(t) {
            var e, i, s = this.a.urls || [], n = this.a.families || [], o = this.a.testStrings || {}, a = new g();
            for (e = 0, i = s.length; e < i; e++) f(this.c, s[e], m(a));
            var r = [];
            for (e = 0, i = n.length; e < i; e++) if (s = n[e].split(":"), s[1]) for (var h = s[1].split(","), l = 0; l < h.length; l += 1) r.push(new _(s[0], h[l])); else r.push(new _(s[0]));
            v(a, function() {
                t(r, o);
            });
        };
        var lt = "https://fonts.googleapis.com/css", ct = {
            latin: "BESbswy",
            "latin-ext": "çöüğş",
            cyrillic: "йяЖ",
            greek: "αβΣ",
            khmer: "កខគ",
            Hanuman: "កខគ"
        }, ut = {
            thin: "1",
            extralight: "2",
            "extra-light": "2",
            ultralight: "2",
            "ultra-light": "2",
            light: "3",
            regular: "4",
            book: "4",
            medium: "5",
            "semi-bold": "6",
            semibold: "6",
            "demi-bold": "6",
            demibold: "6",
            bold: "7",
            "extra-bold": "8",
            extrabold: "8",
            "ultra-bold": "8",
            ultrabold: "8",
            black: "9",
            heavy: "9",
            l: "3",
            r: "4",
            b: "7"
        }, dt = {
            i: "i",
            italic: "i",
            n: "n",
            normal: "n"
        }, pt = /^(thin|(?:(?:extra|ultra)-?)?light|regular|book|medium|(?:(?:semi|demi|extra|ultra)-?)?bold|black|heavy|l|r|b|[1-9]00)?(n|i|normal|italic)?$/, ft = {
            Arimo: !0,
            Cousine: !0,
            Tinos: !0
        };
        et.prototype.load = function(t) {
            var e = new g(), i = this.c, s = new J(this.a.api, this.a.text), n = this.a.families;
            Z(s, n);
            var o = new $(n);
            tt(o), f(i, Q(s), m(e)), v(e, function() {
                t(o.a, o.c, ft);
            });
        }, it.prototype.load = function(t) {
            var e = this.a.id, i = this.c.o;
            e ? y(this.c, (this.a.api || "https://use.typekit.net") + "/" + e + ".js", function(e) {
                if (e) t([]); else if (i.Typekit && i.Typekit.config && i.Typekit.config.fn) {
                    e = i.Typekit.config.fn;
                    for (var s = [], n = 0; n < e.length; n += 2) for (var o = e[n], a = e[n + 1], r = 0; r < a.length; r++) s.push(new _(o, a[r]));
                    try {
                        i.Typekit.load({
                            events: !1,
                            classes: !1,
                            async: !0
                        });
                    } catch (t) {}
                    t(s);
                }
            }, 2e3) : t([]);
        }, st.prototype.load = function(t) {
            var e = this.f.id, i = this.c.o, s = this;
            e ? (i.__webfontfontdeckmodule__ || (i.__webfontfontdeckmodule__ = {}), 
            i.__webfontfontdeckmodule__[e] = function(e, i) {
                for (var n = 0, o = i.fonts.length; n < o; ++n) {
                    var a = i.fonts[n];
                    s.a.push(new _(a.name, S("font-weight:" + a.weight + ";font-style:" + a.style)));
                }
                t(s.a);
            }, y(this.c, (this.f.api || "https://f.fontdeck.com/s/css/js/") + p(this.c) + "/" + e + ".js", function(e) {
                e && t([]);
            })) : t([]);
        };
        var yt = new V(window);
        yt.a.c.custom = function(t, e) {
            return new K(e, t);
        }, yt.a.c.fontdeck = function(t, e) {
            return new st(e, t);
        }, yt.a.c.monotype = function(t, e) {
            return new z(e, t);
        }, yt.a.c.typekit = function(t, e) {
            return new it(e, t);
        }, yt.a.c.google = function(t, e) {
            return new et(e, t);
        };
        var gt = {
            load: a(yt.load, yt)
        };
        void 0 !== (s = function() {
            return gt;
        }.call(e, i, e, t)) && (t.exports = s);
    }();
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = i(65);
    e.Boot = s.default;
    var n = i(19);
    e.Gameplay = n.default;
    var o = i(28);
    e.Menu = o.default;
    var a = i(22);
    e.Garage = a.default;
    var r = i(23);
    e.ChooseZone = r.default;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0, i(13), i(10);
    var n = i(66), o = i(2), a = i(31), r = i(27), h = i(56), l = i(12), c = i(19), u = function(t) {
        function e() {
            var i = t.call(this) || this;
            return i.name = e.Name, i;
        }
        return s(e, t), e.prototype.init = function() {
            var t = this;
            this.game.canvas.oncontextmenu = function(t) {
                t.preventDefault();
            }, this.game.input.maxPointers = 3, this.game.input.addPointer(), this.game.input.addPointer(), 
            l.default.isDesktop ? (this.scale.scaleMode = Phaser.ScaleManager.SHOW_ALL, 
            this.scale.pageAlignHorizontally = !0, this.game.scale.windowConstraints.bottom = "visual", 
            this.game.onBlur.add(function() {
                t.game.sound.mute = !0;
            }), this.game.onFocus.add(function() {
                c.default.isAdsPause || (t.game.sound.mute = !1);
            })) : (this.scale.scaleMode = Phaser.ScaleManager.USER_SCALE, this.scale.fullScreenScaleMode = Phaser.ScaleManager.USER_SCALE, 
            window.addEventListener("resize", function() {
                return e.mobileResizeCallback(t.game.scale);
            }), this.game.scale.onSizeChange.add(function() {
                o.Constants.LANDSCAPE_LOCKED ? t.game.width > t.game.height ? t.handleCorrect() : t.handleIncorrect() : o.Constants.PORTRAIT_LOCKED && (t.game.width < t.game.height ? t.handleCorrect() : t.handleIncorrect()), 
                t.game.state.getCurrentState().resize();
            }, this), e.mobileResizeCallback(this.game.scale), document.addEventListener("pause", function() {
                t.game.sound.mute = !0;
            }), document.addEventListener("resume", function() {
                c.default.isAdsPause || (t.game.sound.mute = !1);
            }), this.stage.disableVisibilityChange = !1, this.game.onPause.add(function() {
                t.game.sound.mute = !0;
            }), this.game.onResume.add(function() {
                c.default.isAdsPause || (t.game.sound.mute = !1);
            }));
        }, e.mobileResizeCallback = function(t) {
            var i = window.innerWidth, s = window.innerHeight;
            e.setScaling(t.game);
            var n = 720 * o.Constants.GAME_SCALE, a = 480 * o.Constants.GAME_SCALE, r = 1;
            r /= i > s ? s / a : s / n, o.Constants.WIDTH = 720, o.Constants.HEIGHT = 480, 
            o.Constants.CALCULATED_WIDTH = Math.ceil(i * r), o.Constants.CALCULATED_HEIGHT = Math.ceil(s * r), 
            t.setGameSize(o.Constants.CALCULATED_WIDTH, o.Constants.CALCULATED_HEIGHT), 
            t.setUserScale(1 / r, 1 / r), o.Constants.LANDSCAPE_LOCKED && (t.game.width > t.game.height ? (document.getElementById("orientation").style.display = "none", 
            document.getElementById("content").style.display = "block") : (document.getElementById("orientation").style.display = "block", 
            document.getElementById("content").style.display = "none"));
        }, e.setScaling = function(t) {
            var e = window.innerWidth > window.innerHeight ? window.innerWidth : window.innerHeight;
            e *= t.device.pixelRatio, o.Constants.GAME_SCALE = 1;
        }, e.prototype.preload = function() {
            var t = this;
            this.game.load.cacheBuster = 1685710592437;
            var e = "x" + o.Constants.GAME_SCALE + "/";
            o.Images.preloadList.forEach(function(i) {
                t.game.load.image(i, "assets/images/" + e + i + ".png");
            }), o.JSONData.preloadList.forEach(function(e) {
                t.game.load.json(e, "assets/levels/" + e + ".json");
            }), o.Atlases.preloadList.forEach(function(i) {
                t.game.load.atlas(i, "assets/atlases/" + e + i + ".png", "assets/atlases/" + e + i + ".json");
            }), o.Sounds.preloadList.forEach(function(e) {
                t.game.load.audio(e, [ "assets/sound/" + e + ".mp3" ]);
            });
        }, e.prototype.create = function() {
            n.default.hide(), "".length > 0 || (r.default.Current === r.default.YEP10 ? this.game.state.start(a.default.Name) : this.game.state.start(h.default.Name));
        }, e.prototype.handleCorrect = function() {
            document.getElementById("orientation").style.display = "none", document.getElementById("content").style.display = "block";
        }, e.prototype.handleIncorrect = function() {
            document.getElementById("orientation").style.display = "block", document.getElementById("content").style.display = "none";
        }, e.Name = "boot", e;
    }(Phaser.State);
    e.default = u;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {}
        return t.show = function() {
            var t = document.getElementById("loader");
            t && (t.style.display = "block");
        }, t.hide = function() {
            var t = document.getElementById("loader");
            t && (t.style.display = "none");
        }, t;
    }();
    e.default = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {
            this.updated = [], this.restarted = [], this.objects = [], this.game = null;
        }
        return t.prototype.start = function() {
            this.view.start(), this.physics.start();
        }, t.prototype.init = function(t) {
            this.game = t;
        }, t.prototype.add = function(t) {
            this.objects.push(t), t.update && (this.updatedLen = this.updated.push(t)), 
            t.restart && this.restarted.push(t), t.body && this.physics.add(t), 
            t.graphic && this.view.add(t);
        }, t.prototype.update = function(t) {
            this.physics.update(t);
            for (var e = 0; e < this.updatedLen; e++) {
                this.updated[e].update(t);
            }
        }, t.prototype.restart = function() {
            for (var t = this.restarted.length, e = 0; e < t; e++) {
                this.restarted[e].restart();
            }
        }, t.prototype.release = function() {
            for (var t = this.objects.length, e = 0; e < t; e++) {
                this.objects[e].release();
            }
            this.objects.splice(0, t), this.restarted.splice(0, this.restarted.length), 
            this.updated.splice(0, this.updatedLen), this.updatedLen = 0, this.view.release(), 
            this.physics.release();
        }, t;
    }();
    e.GameCore = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = i(0), n = function() {
        function t() {
            this.type = -1;
        }
        return t.prototype.create = function(t) {
            void 0 === t && (t = null);
        }, t.prototype.release = function() {
            if (this.graphic) {
                if (this.graphic.dispose) try {
                    this.graphic.dispose();
                } catch (t) {}
                this.graphic = null;
            }
            if (this.body) {
                try {
                    s.NapeUtil.disposeBody(this.body);
                } catch (t) {}
                this.body = null;
            }
        }, t;
    }();
    e.GameObject = n;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t(t) {
            this.game = null, this.game = t;
        }
        return t.prototype.add = function(t) {}, t.prototype.release = function() {
            this.game = null, this.raceCamera = null;
        }, t.prototype.update = function(t, e, i, s) {}, t.prototype.start = function() {}, 
        t;
    }();
    e.GameView = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {
            this.obj = null, this.bodyW = 64, this.bodyH = 32, this.bodyDensity = 1, 
            this.bodyMassType = 0, this.wheelBackR = 16, this.wheelBackDx = 32, 
            this.wheelBackDensity = 1, this.driverDensity = 0, this.driverDx = 32, 
            this.driverDy = 0, this.driverW = 64, this.driverH = 64, this.axisBackY = 2, 
            this.axisBackLen = 30, this.axisBackAngle = .5 * Math.PI, this.damperBackY = 0, 
            this.damperBackLen = 32, this.damperBackFreq = 10, this.damperBackDamp = 1, 
            this.wheelFrontR = 16, this.wheelFrontDx = 32, this.wheelFrontDensity = 1, 
            this.axisFrontY = 0, this.axisFrontLen = 32, this.axisFrontAngle = .5 * Math.PI, 
            this.damperFrontY = 2, this.damperFrontLen = 30, this.damperFrontFreq = 10, 
            this.damperFrontDamp = 1, this.wd = 2, this.maxSpeed = 1e3, this.torque = 1e3, 
            this.maxTorque = 2e3, this.flipTorque = 1e3, this.maxFlipSpeed = 3, 
            this.boostForce = 1e3, this.skinId = 1, this.wheelBackFriction = 2, 
            this.wheelFrontFriction = 2, this.maxSpeedPct = 5, this.torquePct = 5, 
            this.wheelFrictionPct = 10, this.wheelRadiusValue = 1, this.boostValue = 1, 
            this.handlingPct = 5, this.engineCount = 3, this.handlingCount = 3, 
            this.boostCount = 3, this.wheelsCount = 3, this.wheels = 0, this.colorId = 1;
        }
        return t.prototype.setData = function(t) {
            this.setData2(t), this.getData();
        }, t.prototype.setData2 = function(t) {
            this.bodyW = t.bodyW, this.bodyH = t.bodyH, this.bodyDensity = t.bodyDensity, 
            this.bodyMassType = t.bodyMassType, this.wheelBackDx = t.wheelBackDx, 
            this.wheelFrontDx = t.wheelFrontDx, this.driverDensity = t.driverDensity, 
            this.driverDx = t.driverDx, this.driverDy = t.driverDy, this.driverW = t.driverW, 
            this.driverH = t.driverH, this.wheelBackR = t.wheelBackR, this.wheelBackDensity = t.wheelBackDensity, 
            this.wheelBackFriction = t.wheelBackFriction, this.axisBackAngle = t.axisBackAngle, 
            this.axisBackY = t.axisBackY, this.axisBackLen = t.axisBackLen, this.damperBackY = t.damperBackY, 
            this.damperBackLen = t.damperBackLen, this.damperBackFreq = t.damperBackFreq, 
            this.damperBackDamp = t.damperBackDamp, this.wheelFrontR = t.wheelFrontR, 
            this.wheelFrontDensity = t.wheelFrontDensity, this.wheelFrontFriction = t.wheelFrontFriction, 
            this.axisFrontAngle = t.axisFrontAngle, this.axisFrontY = t.axisFrontY, 
            this.axisFrontLen = t.axisFrontLen, this.damperFrontY = t.damperFrontY, 
            this.damperFrontLen = t.damperFrontLen, this.damperFrontFreq = t.damperFrontFreq, 
            this.damperFrontDamp = t.damperFrontDamp, this.wd = t.wd, this.maxSpeed = t.maxSpeed, 
            this.torque = t.torque, this.maxTorque = t.maxTorque, this.flipTorque = t.flipTorque, 
            this.maxFlipSpeed = t.maxFlipSpeed, this.boostForce = t.boostForce, 
            this.skinId = t.skinId, this.maxSpeedPct = t.maxSpeedPct, this.torquePct = t.torquePct, 
            this.wheelFrictionPct = t.wheelFrictionPct, this.wheelRadiusValue = t.wheelRadiusValue, 
            this.boostValue = t.boostValue, this.handlingPct = t.handlingPct, this.engineCount = t.engineCount, 
            this.handlingCount = t.handlingCount, this.boostCount = t.boostCount, 
            this.wheelsCount = t.wheelsCount, this.wheels = t.wheels;
        }, t.prototype.getData = function() {
            return null === this.obj && (this.obj = {}), this.obj.bodyW = this.bodyW, 
            this.obj.bodyH = this.bodyH, this.obj.bodyDensity = this.bodyDensity, 
            this.obj.bodyMassType = this.bodyMassType, this.obj.bodyMassType = this.bodyMassType, 
            this.obj.wheelBackDx = this.wheelBackDx, this.obj.wheelFrontDx = this.wheelFrontDx, 
            this.obj.driverDensity = this.driverDensity, this.obj.driverDx = this.driverDx, 
            this.obj.driverDy = this.driverDy, this.obj.driverW = this.driverW, 
            this.obj.driverH = this.driverH, this.obj.wheelBackR = this.wheelBackR, 
            this.obj.wheelBackDensity = this.wheelBackDensity, this.obj.wheelBackFriction = this.wheelBackFriction, 
            this.obj.axisBackAngle = this.axisBackAngle, this.obj.axisBackY = this.axisBackY, 
            this.obj.axisBackLen = this.axisBackLen, this.obj.damperBackY = this.damperBackY, 
            this.obj.damperBackLen = this.damperBackLen, this.obj.damperBackFreq = this.damperBackFreq, 
            this.obj.damperBackDamp = this.damperBackDamp, this.obj.wheelFrontR = this.wheelFrontR, 
            this.obj.wheelFrontDensity = this.wheelFrontDensity, this.obj.wheelFrontFriction = this.wheelFrontFriction, 
            this.obj.axisFrontAngle = this.axisFrontAngle, this.obj.axisFrontY = this.axisFrontY, 
            this.obj.axisFrontLen = this.axisFrontLen, this.obj.damperFrontY = this.damperFrontY, 
            this.obj.damperFrontLen = this.damperFrontLen, this.obj.damperFrontFreq = this.damperFrontFreq, 
            this.obj.damperFrontDamp = this.damperFrontDamp, this.obj.wd = this.wd, 
            this.obj.maxSpeed = this.maxSpeed, this.obj.torque = this.torque, this.obj.maxTorque = this.maxTorque, 
            this.obj.flipTorque = this.flipTorque, this.obj.maxFlipSpeed = this.maxFlipSpeed, 
            this.obj.boostForce = this.boostForce, this.obj.skinId = this.skinId, 
            this.obj.maxSpeedPct = this.maxSpeedPct, this.obj.torquePct = this.torquePct, 
            this.obj.wheelFrictionPct = this.wheelFrictionPct, this.obj.wheelRadiusValue = this.wheelRadiusValue, 
            this.obj.boostValue = this.boostValue, this.obj.handlingPct = this.handlingPct, 
            this.obj.engineCount = this.engineCount, this.obj.handlingCount = this.handlingCount, 
            this.obj.boostCount = this.boostCount, this.obj.wheelsCount = this.wheelsCount, 
            this.obj.wheels = this.wheels, this.obj;
        }, t.prototype.cloneWheel = function(t) {
            void 0 === t && (t = !0), t ? (this.wheelFrontR = this.wheelBackR, this.wheelFrontDensity = this.wheelBackDensity, 
            this.wheelFrontFriction = this.wheelBackFriction, this.axisFrontY = this.axisBackY, 
            this.axisFrontLen = this.axisBackLen, this.damperFrontY = this.damperBackY, 
            this.damperFrontLen = this.damperBackLen, this.damperFrontFreq = this.damperBackFreq, 
            this.damperFrontDamp = this.damperBackDamp) : (this.wheelBackR = this.wheelFrontR, 
            this.wheelBackDensity = this.wheelFrontDensity, this.wheelBackFriction = this.wheelFrontFriction, 
            this.axisBackY = this.axisFrontY, this.axisBackLen = this.axisFrontLen, 
            this.damperBackY = this.damperFrontY, this.damperBackLen = this.damperFrontLen, 
            this.damperBackFreq = this.damperFrontFreq, this.damperBackDamp = this.damperFrontDamp);
        }, t;
    }();
    e.CarParams = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {
            this.engine = 0, this.wheel = 0, this.health = 0, this.weapon = 0;
        }
        return t.prototype.isZero = function() {
            return 0 === this.engine && 0 === this.wheel && 0 === this.health && 0 === this.weapon;
        }, t;
    }();
    e.CarUpgrades = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = i(12), n = i(33), o = i(0), a = function() {
        function t() {
            this.player = {}, this.bots = [], this.cars = [];
        }
        return t.prototype.reset = function() {
            this.player.x = .5 * s.default.GAME_W, this.player.y = .5 * s.default.GAME_H, 
            this.bots.splice(0, this.bots.length), this.cars.splice(0, this.cars.length);
        }, t.prototype.add = function(t) {
            "PlayerWP" === t.className && (n.RacesData.data = new o.RaceData(), 
            this.player.x = t.params.x, this.player.y = t.params.y, n.RacesData.data.startX = this.player.x);
        }, t.prototype.setDrive = function(t) {
            for (var e = 0; e < this.cars.length; e++) this.cars[e].drive = t;
        }, t.COLORS = [ 1, 3, 3, 1, 3, 1, 1, 1, 1, 1 ], t;
    }();
    e.RaceCars = a;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {
            this.ammo = 100, this.maxAmmo = 100, this.speed = 1, this.damage = 60, 
            this.count = 1;
        }
        return t.prototype.reset = function(t, e) {
            void 0 === t && (t = null), void 0 === e && (e = 0), t && (this.maxAmmo = t.ammo + t.upg * e, 
            this.speed = t.speed, this.damage = t.damage, this.count = t.count, 
            this.life = t.life, this.radius = t.radius), this.ammo = this.maxAmmo;
        }, t;
    }();
    e.WeaponParams = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = i(33), n = function() {
        function t() {
            this.save = null, this.firstEnter = !1, this.inited = !1;
        }
        return Object.defineProperty(t, "instance", {
            get: function() {
                return null == t._instance && (t._instance = new t(), t._instance.signalUnlock = new Phaser.Signal()), 
                t._instance;
            },
            enumerable: !0,
            configurable: !0
        }), t.prototype.init = function() {
            if (!this.inited) {
                this.inited = !0, this.save = {}, this.save.skin = 1;
                var e = this.save[t.LAST_ENTER];
                this.save[t.LAST_ENTER] = Date.now(), e || (this.firstEnter = !0), 
                this.save[t.RACE_PREFIX + 1 + t.RACE_RESULT] = 0;
            }
        }, t.prototype.restore = function() {
            void 0 === this.save[t.RACE_PREFIX + 1 + t.RACE_RESULT] && (this.save[t.RACE_PREFIX + 1 + t.RACE_RESULT] = 0);
        }, t.prototype.reset = function() {
            this.inited = !1, this.init();
        }, t.prototype.getSkin = function() {
            return this.skin;
        }, t.prototype.setRaceResult = function(e, i, n) {
            var o = this.save[t.RACE_PREFIX + e.toString() + t.RACE_RESULT];
            if (!o) return e < s.RacesData.MAP_COUNT && (this.save[t.RACE_PREFIX + (e + 1).toString() + t.RACE_RESULT] || (this.save[t.RACE_PREFIX + (e + 1).toString() + t.RACE_RESULT] = 0)), 
            this.save[t.RACE_PREFIX + e.toString() + t.RACE_RESULT] = i, this.save[t.RACE_PREFIX + e.toString() + t.RACE_TIME] = n, 
            !0;
            i > Number(o) && (this.save[t.RACE_PREFIX + e.toString() + t.RACE_RESULT] = i);
            var a = this.save[t.RACE_PREFIX + e.toString() + t.RACE_TIME];
            return n < parseFloat(a || 100500) && (this.save[t.RACE_PREFIX + e.toString() + t.RACE_TIME] = n, 
            !0);
        }, t.prototype.setScore = function(e, i) {
            return this.save[t.RACE_PREFIX + e.toString() + t.RACE_SCORE] = i, this.getTotalScore();
        }, t.prototype.getTotalScore = function() {
            for (var e = 0, i = 0; i < s.RacesData.MAP_COUNT; i++) e += this.save[t.RACE_PREFIX + (i + 1).toString() + t.RACE_SCORE];
            return e;
        }, t.prototype.getTotalStars = function() {
            for (var e = 0, i = 0; i < s.RacesData.MAP_COUNT; i++) void 0 !== t.instance.save[t.RACE_PREFIX + (i + 1).toString() + t.RACE_RESULT] && (e += this.save[t.RACE_PREFIX + (i + 1).toString() + t.RACE_RESULT]);
            return e;
        }, t.prototype.unlockAll = function() {
            for (var e = 1; e < 25; e++) this.save[t.RACE_PREFIX + e.toString() + t.RACE_RESULT] = 2;
            this.save[t.LAST_ENTER] = Date.now(), this.signalUnlock.dispatch();
        }, Object.defineProperty(t.prototype, "skin", {
            get: function() {
                return this.save.skin;
            },
            set: function(t) {
                this.save.skin = t;
            },
            enumerable: !0,
            configurable: !0
        }), t.prototype.unlockSkin = function(t, e) {
            return e > 0 && (!0 !== this.save["skin" + t] && (this.save["skin" + t] = !0, 
            !0));
        }, t.LAST_ENTER = "l_e", t.RACE_PREFIX = "r_", t.RACE_RESULT = "_r", t.RACE_SCORE = "_s", 
        t.RACE_TIME = "_t", t;
    }();
    e.Inventory = n;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {
            this.skins = {};
        }
        return t;
    }();
    e.LeagueVO = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {}
        return t;
    }();
    e.MapVO = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {
            this.assetsReady = !1, this.restarted = !1, this.gravityY = 1400, this.countdown = 0, 
            this.timer = 0, this.startX = 0, this.finishX = 0, this.skinId = 1, 
            this.delayForMaks = .2;
        }
        return t.prototype.reset = function() {
            this.assetsReady = !1, this.restarted = !1, this.startX = this.finishX = 0, 
            this.restart();
        }, t.prototype.restart = function() {
            this.flip = 0, this.delayForMaks = .2;
        }, t;
    }();
    e.RaceData = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t(t, e) {
            this.width = t.width, this.dx = t.x, this.texture = e, this.point = new Phaser.Point(0, t.y);
        }
        return t;
    }();
    e.BgElVo = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {
            this.req_id = 1;
        }
        return t;
    }();
    e.ShopCarVO = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {}
        return t.cars = [], t.carsCount = 0, t;
    }();
    e.ShopData = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = Phaser.Signal, n = nape.constraint.AngleJoint, o = nape.constraint.DistanceJoint, a = nape.constraint.LineJoint, r = nape.constraint.WeldJoint, h = nape.geom.GeomPoly, l = nape.geom.GeomPolyList, c = nape.geom.Vec2, u = nape.phys.Body, d = nape.phys.BodyType, p = nape.phys.Material, f = nape.shape.Circle, y = nape.shape.Polygon, g = i(0), m = i(4), v = i(7), b = i(11), x = i(6), _ = i(5), w = i(9), P = i(87), C = i(1), T = i(3), S = function() {
        function t() {
            this.complete = new s();
        }
        return t.prototype.createAllCars = function() {
            this.cars = g.CarsData.cars, this.createPlayerCar(), this.carsCreated();
        }, t.prototype.carsCreated = function() {
            var t = g.CarsData.cars.cars;
            this.playerParams = null, t = null, this.complete.dispatch(this);
        }, t.prototype.dispose = function() {
            this.complete.removeAll();
        }, t.prototype.createPlayerCar = function() {
            this.playerParams = g.CarsData.params;
            var e = g.CarsData.cars.player.x, i = g.CarsData.cars.player.y, s = t.createCar(this.playerParams, e, i, !0, !1);
            s.controller = new g.PlayerController(s), s.frontWheel.graphic.createGroundParts(), 
            s.backWheel.graphic.createGroundParts(), s.frame.graphic.createSmokeParts(), 
            m.MaxGameCore.instance.car = s;
        }, t.createWheel = function(t, e, i, s) {
            var r = i ? t.wheelBackFriction : t.wheelFrontFriction, h = i ? t.wheelBackDensity : t.wheelFrontDensity, l = new u(d.DYNAMIC);
            l.disableCCD = !0;
            var y = new p(0, r, r, h), m = i ? t.wheelBackR : t.wheelFrontR, x;
            x = new f(m, null, y, v.Filters.WHEEL), l.cbTypes.add(b.CbTypes.WHEEL), 
            l.shapes.add(x), l.compound = e;
            var w;
            w = i ? -t.wheelBackDx : t.wheelFrontDx;
            var P = i ? t.axisBackY : t.axisFrontY, C = i ? t.axisBackLen : t.axisFrontLen, T = i ? t.damperBackY : t.damperFrontY, S = i ? t.damperBackLen : t.damperFrontLen, A = 2 * S, E = i ? t.damperBackFreq : t.damperFrontFreq, I = i ? t.damperBackDamp : t.damperFrontDamp;
            l.position.setxy(s.position.x + w, s.position.y + S);
            var M = c.fromPolar(1, i ? t.axisBackAngle : t.axisFrontAngle), O = new a(s, l, c.weak(w, P), c.weak(), M, 0, C);
            O.compound = l.compound, M.dispose();
            var R = new o(s, l, c.weak(w, T), c.weak(), S, A);
            R.frequency = E, R.damping = I, R.ignore = !0, R.stiff = !1, R.compound = l.compound;
            var B = new g.WheelObject();
            if (!i) {
                var L = new n(s, l, 0, 0, 1);
                L.active = !1, L.stiff = !1, L.damping = 100, L.compound = l.compound, 
                B.brakeJoint = L;
            }
            return B.skinId = t.skinId, B.body = l, B.graphic = _.GraphicUtil.createCarWheelGraphic(t, i ? t.wheelBackR : t.wheelFrontR, i), 
            B.material = y, B.lineJoint = O, B.distanceJoint = R, B.isPlayer = !0, 
            B.create(), B;
        }, t.createDriver = function(t, e, i) {
            var s = i.body, n = new g.DriverObject(), o = new u(d.DYNAMIC), a = new p(0, 0, 0, t.driverDensity, .001);
            o.shapes.add(new y(y.box(t.driverW, t.driverH, !0), a, v.Filters.NOTHING)), 
            o.userData.dx = 0, o.userData.dy = t.driverDy, n.body = o, o.compound = e;
            var h = new r(s, o, c.weak(0, t.driverDy), c.weak(), 0);
            h.ignore = !0, h.compound = o.compound, n.weld = h, n.dx = t.driverDx, 
            n.create();
            var l = g.CarsData.geom[1], f = s.position.x, m = s.position.y, C = w.Materials.DEFAULT, S = "driver_shin", A = l[S], E = new P.DriverPartObject();
            E.graphic = _.GraphicUtil.createImage(f + A.x, m + A.y, A.r, T.AssetsStorage.instance.getByKey(S)), 
            E.body = g.NapeUtil.createRectBodyWH(d.DYNAMIC, v.Filters.DRIVER_PART, !1, A.w, A.h, A.x + f, A.y + m, A.r, b.CbTypes.DRIVER_PART, C), 
            E.body.compound = e, E.create(A);
            var I = new P.DriverPartObject();
            I.graphic = _.GraphicUtil.createImage(f + A.x, m + A.y, A.r, T.AssetsStorage.instance.getByKey(S)), 
            I.body = g.NapeUtil.createRectBodyWH(d.DYNAMIC, v.Filters.DRIVER_PART, !1, A.w, A.h, A.x + f, A.y + m, A.r, b.CbTypes.DRIVER_PART, C), 
            I.body.compound = e, I.create(A), S = "driver_hip", A = l[S];
            var M = new P.DriverPartObject();
            M.graphic = _.GraphicUtil.createImage(f + A.x, m + A.y, A.r, T.AssetsStorage.instance.getByKey(S)), 
            M.body = g.NapeUtil.createRectBodyWH(d.DYNAMIC, v.Filters.DRIVER_PART, !1, A.w, A.h, A.x + f, A.y + m, A.r, b.CbTypes.DRIVER_PART, C), 
            M.body.compound = e, M.create(A);
            var O = new P.DriverPartObject();
            O.graphic = _.GraphicUtil.createImage(f + A.x, m + A.y, A.r, T.AssetsStorage.instance.getByKey(S)), 
            O.body = g.NapeUtil.createRectBodyWH(d.DYNAMIC, v.Filters.DRIVER_PART, !1, A.w, A.h, A.x + f, A.y + m, A.r, b.CbTypes.DRIVER_PART, C), 
            O.body.compound = e, O.create(A), S = "driver_corpse", A = l[S];
            var R = new P.DriverPartObject();
            R.graphic = _.GraphicUtil.createImage(f + A.x, m + A.y, A.r, T.AssetsStorage.instance.getByKey(S)), 
            R.body = g.NapeUtil.createRectBodyWH(d.DYNAMIC, v.Filters.DRIVER_PART, !1, A.w, A.h, A.x + f, A.y + m, A.r, b.CbTypes.DRIVER_PART, C), 
            R.body.compound = e, R.create(A), S = "driver_arm", A = l[S];
            var B = new P.DriverPartObject();
            B.graphic = _.GraphicUtil.createImage(f + A.x, m + A.y, A.r, T.AssetsStorage.instance.getByKey(S)), 
            B.body = g.NapeUtil.createRectBodyWH(d.DYNAMIC, v.Filters.DRIVER_PART, !1, A.w, A.h, A.x + f, A.y + m, A.r, b.CbTypes.DRIVER_PART, C), 
            B.body.compound = e, B.create(A);
            var L = new P.DriverPartObject();
            L.graphic = _.GraphicUtil.createImage(f + A.x, m + A.y, A.r, T.AssetsStorage.instance.getByKey(S)), 
            L.body = g.NapeUtil.createRectBodyWH(d.DYNAMIC, v.Filters.DRIVER_PART, !1, A.w, A.h, A.x + f, A.y + m, A.r, b.CbTypes.DRIVER_PART, C), 
            L.body.compound = e, L.create(A), S = "driver_forearm", A = l[S];
            var D = new P.DriverPartObject();
            D.graphic = _.GraphicUtil.createImage(f + A.x, m + A.y, A.r, T.AssetsStorage.instance.getByKey(S)), 
            D.body = g.NapeUtil.createRectBodyWH(d.DYNAMIC, v.Filters.DRIVER_PART, !1, A.w, A.h, A.x + f, A.y + m, A.r, b.CbTypes.DRIVER_PART, C), 
            D.body.compound = e, D.create(A);
            var k = new P.DriverPartObject();
            k.graphic = _.GraphicUtil.createImage(f + A.x, m + A.y, A.r, T.AssetsStorage.instance.getByKey(S)), 
            k.body = g.NapeUtil.createRectBodyWH(d.DYNAMIC, v.Filters.DRIVER_PART, !1, A.w, A.h, A.x + f, A.y + m, A.r, b.CbTypes.DRIVER_PART, C), 
            k.body.compound = e, k.create(A), S = "driver_head", A = l[S];
            var F = new P.DriverPartObject();
            F.graphic = _.GraphicUtil.createImage(f + A.x, m + A.y, A.r, T.AssetsStorage.instance.getByKey(S)), 
            F.body = g.NapeUtil.createRectBodyWH(d.DYNAMIC, v.Filters.DRIVER_PART, !1, A.w, A.h, A.x + f, A.y + m, A.r, b.CbTypes.DRIVER, C), 
            F.body.compound = e, F.create(A);
            var G = 10 * x.default.TO_RAD;
            return E.createJoints(M, l.hip_joint, f, m, G), I.createJoints(O, l.hip_joint, f, m, G), 
            M.createJoints(R, l.corpse_joint, f, m, G), O.createJoints(R, l.corpse_joint, f, m, G), 
            D.createJoints(B, l.forearm_joint, f, m, G), k.createJoints(L, l.forearm_joint, f, m, G), 
            B.createJoints(R, l.arm_joint, f, m, G), L.createJoints(R, l.arm_joint, f, m, G), 
            F.createJoints(R, l.head_joint, f, m, G), n.frameBody = i.body, n.connectArm(D, l.steer_joint, f, m, G), 
            n.connectLeg(E, l.shin_joint, f, m, G), n.parts[0] = F, n.parts[1] = R, 
            n.parts[2] = M, n.parts[3] = E, n.parts[4] = B, n.parts[5] = D, n.parts_mirror[0] = null, 
            n.parts_mirror[1] = null, n.parts_mirror[2] = O, n.parts_mirror[3] = I, 
            n.parts_mirror[4] = L, n.parts_mirror[5] = k, n;
        }, t.createFrame = function(e, i, s, n) {
            var o = new g.FrameObject(), a = new u(d.DYNAMIC, c.weak(i, s));
            a.cbTypes.add(b.CbTypes.BODY_COLLIDER);
            var r = new p(0, 0, 0, e.bodyDensity, .001), l;
            0 === e.bodyMassType ? (l = new y(y.box(.5 * e.bodyW, e.bodyH, !0), r, v.Filters.NOTHING), 
            l.translate(c.weak(-e.wheelBackDx, 0)), a.shapes.add(l), l = new y(y.box(.5 * e.bodyW, e.bodyH, !0), r, v.Filters.NOTHING), 
            l.translate(c.weak(e.wheelFrontDx, 0)), a.shapes.add(l)) : a.shapes.add(new y(y.box(e.bodyW, e.bodyH, !0), r, v.Filters.NOTHING));
            var f;
            f = v.Filters.BODY_COLLIDER;
            var m = g.CarsData.geom[1];
            if (m) {
                var x = m.points;
                if (null !== x) {
                    for (var P = [], C = x.length, T = 0; T < C; T++) P[P.length] = c.weak(x[T].x >> 0, x[T].y >> 0);
                    var S = new h(P);
                    if (S.isConvex()) l = new y(S, w.Materials.WIEGHTLESS, f), S.dispose(), 
                    a.shapes.add(l); else {
                        for (S.convexDecomposition(!1, t.polyList), S.dispose(); !t.polyList.empty(); ) S = t.polyList.pop(), 
                        l = new y(S, w.Materials.WIEGHTLESS, f), a.shapes.add(l), 
                        S.dispose();
                        t.polyList.clear();
                    }
                }
            }
            return a.align(), a.compound = n, a.userData.skinId = e.skinId, o.body = a, 
            o.skinId = e.skinId, o.graphic = _.GraphicUtil.createCarFrameGraphic(e, m), 
            o.create(e), o;
        }, t.createCar = function(e, i, s, n, o) {
            var a = new g.BikeObject(), r = t.createFrame(e, i, s, a.compound);
            a.frame = r;
            var h;
            h = t.createWheel(e, a.compound, !0, r.body), a.backWheel = h, h = t.createWheel(e, a.compound, !1, r.body), 
            a.frontWheel = h, a.brakeJoint = h.brakeJoint;
            var l;
            e.driverDensity > 0 && (l = t.createDriver(e, a.compound, r), a.driver = l), 
            a.backWheel.brakeMaterial = a.backWheel.material.copy(), a.backWheel.brakeMaterial.dynamicFriction = a.backWheel.brakeMaterial.staticFriction = .1 * a.backWheel.material.staticFriction;
            var u = g.Inventory.instance.getSkin(), d = g.CarsData.geom[1], p;
            p = new g.DecorObject(!0), p.graphic = _.GraphicUtil.createImage(0, 0, 0, T.AssetsStorage.instance.getByKey("suspend_back")), 
            a.suspendBack = p, p.type = C.ObjectTypes.CAR, a.suspendBackLocal = c.get(d.suspend_back.x, d.suspend_back.y), 
            a.suspendBackW = d.suspend_back_w, p = new g.DecorObject(!0), p.graphic = _.GraphicUtil.createImage(0, 0, 0, T.AssetsStorage.instance.getByKey("suspend_front")), 
            a.suspendFront = p, a.suspendFrontAngle = e.axisFrontAngle, p.type = C.ObjectTypes.CAR, 
            a.create(e), a.x = i, a.y = s, a.rotation = 0;
            var f = m.MaxGameCore.instance;
            f.add(a.backWheel), f.add(a.frontWheel), a.suspendBack && f.add(a.suspendBack);
            var y = !1;
            return 3 !== u && 6 !== u && 2 !== u || (y = !0, a.suspendFront && f.add(a.suspendFront)), 
            f.add(a.frame), y || a.suspendFront && f.add(a.suspendFront), a.driver && (f.add(a.driver), 
            a.driver.activateMirrorParts(!0), f.add(a.driver.parts_mirror[4]), f.add(a.driver.parts_mirror[5]), 
            f.add(a.driver.parts_mirror[2]), f.add(a.driver.parts_mirror[3]), a.driver.activateMirrorParts(!1), 
            6 === u ? (f.add(a.driver.parts[2]), f.add(a.driver.parts[1]), f.add(a.driver.parts[0]), 
            f.add(a.driver.parts[3]), f.add(a.driver.parts[4]), f.add(a.driver.parts[5])) : 2 === u ? (f.add(a.driver.parts[1]), 
            f.add(a.driver.parts[0]), f.add(a.driver.parts[2]), f.add(a.driver.parts[3]), 
            f.add(a.driver.parts[4]), f.add(a.driver.parts[5])) : (f.add(a.driver.parts[0]), 
            f.add(a.driver.parts[1]), f.add(a.driver.parts[2]), f.add(a.driver.parts[3]), 
            f.add(a.driver.parts[4]), f.add(a.driver.parts[5])), a.driver.parts_mirror[2].body.userData.handler = a, 
            a.driver.parts_mirror[3].body.userData.handler = a, a.driver.parts_mirror[4].body.userData.handler = a, 
            a.driver.parts_mirror[5].body.userData.handler = a, a.driver.parts[0].body.userData.handler = a, 
            a.driver.parts[1].body.userData.handler = a, a.driver.parts[2].body.userData.handler = a, 
            a.driver.parts[3].body.userData.handler = a, a.driver.parts[4].body.userData.handler = a, 
            a.driver.parts[5].body.userData.handler = a), l && l.head && f.add(l.head.trailAnimObject), 
            f.add(a), o || (a.id = g.CarsData.cars.cars.length, g.CarsData.cars.cars.push(a)), 
            a;
        }, Object.defineProperty(t, "instance", {
            get: function() {
                return null === t._instance && (t._instance = new t()), t._instance;
            },
            enumerable: !0,
            configurable: !0
        }), t.polyList = new l(), t;
    }();
    e.CarBuilder = S;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.constraint.AngleJoint, o = nape.constraint.PivotJoint, a = nape.geom.Vec2, r = i(0), h = i(1), l = i(37), c = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.started = !1, e;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null), this.body.userData.graphicEx = this.graphic, 
            this.type = h.ObjectTypes.CAR, this.body.userData.dx = t.x, this.body.userData.dy = t.y, 
            this.body.userData.dr = t.r, this.compound = this.body.compound, this.effector = new r.BodyEffector(this.body);
        }, e.prototype.restart = function() {
            if (this.body.allowMovement = this.body.allowRotation = !0, this.trail && this.trail.init(this.body.position.x, this.body.position.y), 
            this.trailAnimObject) {
                this.trailAnimObject.graphic.position.set(this.body.position.x, this.body.position.y);
            }
            this.started = !1;
        }, e.prototype.connect = function(t) {
            this.pivotJoint && (this.pivotJoint.active = t), this.angleJoint && (this.angleJoint.active = t, 
            t && (this.angleJointStiff.jointMin = this.basePhase - this.deltaAngle, 
            this.angleJointStiff.jointMax = this.basePhase + this.deltaAngle), this.angleJointStiff.active = t), 
            t && this.trail && this.trail.init(this.body.position.x, this.body.position.y), 
            this.trailAnimObject && (this.trailAnimObject.graphic.visible = t);
        }, e.prototype.move = function(t, e) {
            this.angleJointStiff.jointMin = this.basePhase - this.deltaAngle + t * e, 
            this.angleJointStiff.jointMax = this.basePhase + this.deltaAngle + t * e, 
            this.angleJoint.jointMin = this.basePhase + t * e, this.angleJoint.jointMax = this.basePhase + t * e;
        }, e.prototype.release = function() {
            this.compound = null, this.pivotJoint && (this.pivotJoint.body1 = null, 
            this.pivotJoint.body2 = null, this.pivotJoint.compound = null, this.angleJoint.body1 = null, 
            this.angleJoint.body2 = null, this.angleJoint.compound = null, this.angleJointStiff.body1 = null, 
            this.angleJointStiff.body2 = null, this.angleJointStiff.compound = null), 
            this.trail && (this.trail = null), this.trailAnimObject && (this.trailAnimObject = null), 
            this.effector.dispose(), this.effector = null, t.prototype.release.call(this);
        }, e.prototype.createJoints = function(t, e, i, s, r) {
            void 0 === r && (r = 0);
            var h = a.get(i + e.x, s + e.y), l = this.body.worldPointToLocal(h), c = t.body.worldPointToLocal(h);
            this.pivotJoint = new o(this.body, t.body, l, c), this.pivotJoint.compound = this.body.compound;
            var u = t.body.rotation - this.body.rotation;
            this.basePhase = u, this.deltaAngle = r, r > 0 && (this.angleJoint = new n(this.body, t.body, u, u, 1), 
            this.angleJoint.stiff = !1, this.angleJoint.damping = 1, this.angleJoint.frequency = 10, 
            this.angleJoint.compound = this.body.compound, this.angleJointStiff = new n(this.body, t.body, u - r, u + r, 1), 
            this.angleJointStiff.compound = this.body.compound), l.dispose(), c.dispose(), 
            h.dispose();
        }, e.prototype.disableMuscles = function() {
            this.angleJoint && (this.angleJoint.active = !1, this.angleJointStiff.jointMin = this.basePhase - 5 * this.deltaAngle, 
            this.angleJointStiff.jointMax = this.basePhase + 5 * this.deltaAngle);
        }, e.prototype.createTrail = function() {
            this.trail = new l.TrailParticlesSystem(), this.trail.init(this.body.position.x, this.body.position.y);
        }, e.prototype.update = function(t) {
            if (this.trailAnimObject) {
                var e = this.trailAnimObject.graphic;
                e.position.set(this.body.position.x, this.body.position.y);
                var i = this.body.velocity, s = i.length;
                if ((this.started || s > 400) && (this.started = !0, s > 50)) {
                    var n = i.angle;
                    n > .25 * Math.PI ? n = .25 * Math.PI : n < -.25 * Math.PI && (n = -.25 * Math.PI), 
                    e.rotation = n;
                }
            }
            this.effector.update(t);
        }, e;
    }(r.GameObject);
    e.DriverPartObject = c;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = Phaser.Signal, n = i(0), o = i(0), a = i(0), r = i(4), h = i(20), l = i(89), c = function() {
        function t() {
            this.complete = new s(), this.handlers = {};
        }
        return t.prototype.start = function() {
            this.parseParams(), this.parseLayers(), this.buildBg(), r.MaxGameCore.instance.initialDeactivate(), 
            this.complete.dispatch(this);
        }, t.prototype.parseParams = function() {
            var t = n.RacesData.map.settings;
            n.RacesData.data.gravityY = t.gravityY, a.MaxPhysics.space.gravity.setxy(0, n.RacesData.data.gravityY), 
            n.RacesData.data.countdown = 0;
        }, t.prototype.buildBg = function() {
            var t = new n.BgObject();
            t.create();
            var e = 1, i = t.layer0.height;
            e = a.GraphicUtil.game.width / a.GraphicUtil.game.height >= h.default.WIDTH / h.default.HEIGHT ? a.GraphicUtil.game.width / h.default.WIDTH : a.GraphicUtil.game.height / h.default.HEIGHT, 
            t.layer0.scale.set(e), t.layer0.y = i - t.layer0.height, t.layer1W = t.layer0.width, 
            r.MaxGameCore.instance.add(t);
        }, t.prototype.parseLayers = function() {
            r.MaxGameCore.instance;
            for (var t = n.RacesData.map, e = t.layers, i = e.length, s = 0; s < i; s++) this.parseLayer(e[s], s);
        }, t.prototype.parseLayer = function(t, e) {
            if (null !== t) for (var i = t.length, s = 0; s < i; s++) {
                var n = t[s], o = this.getObject(n, e);
                null !== o ? (o.create(n), r.MaxGameCore.instance.add(o)) : this.parseObject(n);
            }
        }, t.prototype.parseObject = function(t) {
            "PlayerWP" === t.className && n.CarsData.cars.add(t);
        }, t.prototype.getObject = function(t, e) {
            var i = t.className;
            return i.indexOf("GroundPather") >= 0 ? new n.GroundObject() : i.indexOf("BonesPather") >= 0 ? new n.GroundObject() : i.indexOf("LandscapeShaper") >= 0 || i.indexOf("FinishShaper") >= 0 ? new n.ShaperObject() : i.indexOf("WaterShaper") >= 0 ? new n.WaterObject() : i.indexOf("GeyserE") >= 0 ? new l.GeyserObject() : i.indexOf("MoverPather") >= 0 ? new n.MoverPatherObject() : i.indexOf("DynamicPather") >= 0 || i.indexOf("PillarPather") >= 0 ? new n.PlankObject() : 0 === i.indexOf("Glass") ? new n.GlassBlock() : "TiltZone" === i || "BrakeZone" === i ? new n.WaypointObject() : "Dec2_1" === i ? new n.DecorMultiObject(e <= 1) : 0 === i.indexOf("Dec") || 0 === i.indexOf("Sign") || 0 === i.indexOf("Pillar") ? null !== t.params.id && t.params.id >= 0 ? new o.DecorActObject(e <= 1) : new o.DecorObject(e <= 1) : "BarrelE" === i || "Plank0" === i || "PlankBone" === i || "PlankCandy" === i ? new o.DynamicBodyObject() : 0 === i.indexOf("VecDec_") ? new o.VectorDecor() : "ToggleE" === i ? new o.ToggleObject() : "BoostE" === i ? new o.BoostObject() : "SafePointE" === i ? new o.SafePointObject() : "MotorJointE" === i ? new o.MotorObject() : "PivotJointE" === i ? new o.PivotObject() : "CameraZoneE" === i ? new a.CameraZone() : "SpikesE" === i ? new a.SpikesObject() : 0 === i.indexOf("Removed") ? new a.RemovedBodyObjects() : 0 === i.indexOf("Tnt") ? new a.TntObject() : "FinishZone" === i ? new a.FinishObject() : null;
        }, t.prototype.dispose = function() {
            this.complete.removeAll();
        }, t;
    }();
    e.RaceBuilder = c;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.phys.BodyType, o = i(0), a = i(5), r = i(11), h = i(7), l = i(1), c = i(6), u = i(9), d = i(3), p = i(90), f = function(t) {
        function e() {
            var i = t.call(this) || this;
            return i.parts = new Array(e.PART_COUNT), i.id = -1, i.safeId = -1, 
            i;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null), this.type = l.ObjectTypes.OBJECT;
            var e = t.params, i = e.x, s = e.y;
            null != e.id && (this.id = e.id), null != e.safeId && (this.safeId = e.id), 
            this.emitCounter = 0, this.emitRate = null == e.rate ? 1 : e.rate, this.body = o.NapeUtil.createRectBodyWH(n.STATIC, h.Filters.SENSOR, !0, e.width, e.height, i, s, c.default.TO_RAD * e.rotation, r.CbTypes.GEYSER, u.Materials.DEFAULT), 
            this.width = e.width;
            var p = this.body.rotation, f = t.params.speed;
            this.velX = f * Math.cos(p), this.velY = f * Math.sin(p);
            var y = a.GraphicUtil.game.add.group();
            this.graphic = y;
            var g = d.AssetsStorage.instance;
            this.partPos = 0, this.partMinX = -.5 * this.width + 16, this.partDeltaX = 32;
            var m = a.GraphicUtil.game.add.sprite(0, 0, a.GraphicUtil.currentAtlass, "GeyserBase0000");
            m.x = -.5 * this.width, m.anchor.set(.7, .5), y.addChild(m), this.anim = a.GraphicUtil.game.add.sprite(0, 0, a.GraphicUtil.currentAtlass, "geyser_anim0000"), 
            this.anim.animations.add("geyser_anim", Phaser.Animation.generateFrameNames("geyser_anim", 0, 5, "", 4)), 
            this.anim.anchor.set(-.1, .5), this.anim.animations.getAnimation("geyser_anim").play(30, !0), 
            this.anim.x = m.x, y.addChild(this.anim), this.createBoostParts(1e3, this.width / f), 
            this.partMinY = -.5 * e.height, this.partDeltaY = e.height, this.body.userData.handler = this, 
            this.activate(this.id < 0), y.x = this.body.position.x, y.y = this.body.position.y, 
            y.rotation = c.default.TO_RAD * e.rotation;
        }, e.prototype.createBoostParts = function(t, i) {
            for (var s = 0; s < e.PART_COUNT; s++) {
                var n = new p.GeyserPartClip(t, i);
                this.parts[s] = n, this.graphic.addChild(n);
            }
        }, e.prototype.emit = function(t) {
            if (void 0 === t && (t = 1), this.partPos >= 0) for (;t > 0; ) {
                var i = this.parts[this.partPos], s = this.partMinX + Math.random() * this.partDeltaX, n = this.partMinY + Math.random() * this.partDeltaY;
                i.emit(s, n), this.partPos++, this.partPos >= e.PART_COUNT && (this.partPos = 0), 
                t--;
            }
        }, e.prototype.update = function(t) {
            if (void 0 === t && (t = 0), this.active) {
                this.emitCounter += this.emitRate;
                var i = this.emitCounter >> 0;
                if (this.emit(i), this.emitCounter -= i, this.partPos >= 0) for (var s = 0; s < e.PART_COUNT; s++) {
                    var n = this.parts[s];
                    n.update(t);
                }
            }
        }, e.prototype.release = function() {
            for (var i = 0; i < e.PART_COUNT; i++) {
                var s = this.parts[i];
                s.parent && s.parent.removeChild(s);
            }
            this.parts.splice(0, this.parts.length), this.partPos = -1, t.prototype.release.call(this);
        }, e.prototype.activate = function(t) {
            if (void 0 === t && (t = !0), this.active = t, !this.active) for (var i = 0; i < e.PART_COUNT; i++) {
                var s = this.parts[i];
                s.visible = !1;
            }
        }, e.prototype.isActive = function() {
            return !0;
        }, e.prototype.restart = function() {
            this.review();
        }, e.prototype.review = function() {
            this.id >= 0 && this.activate(!1);
        }, e.PART_COUNT = 60, e;
    }(o.GameObject);
    e.GeyserObject = f;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(0), o = function(t) {
        function e(e, i) {
            var s = t.call(this, n.GraphicUtil.game, 0, 0, n.GraphicUtil.currentAtlass, "particle_boost0000") || this;
            return s.scaleSpeed = 4, s.alphaSpeed = 1, s.velocity = e, s.alphaSpeed = .9 / i, 
            s.scaleSpeed = 1.5 / i, s.ttl = i, s.anchor.set(.5), s.visible = !1, 
            s;
        }
        return s(e, t), e.prototype.update = function(t) {
            void 0 === t && (t = 0), this.visible && (this.x += this.velX * t, this.scale.x -= this.scaleSpeed * t, 
            this.timer += t, this.timer >= this.ttl && (this.visible = !1));
        }, e.prototype.emit = function(t, e) {
            this.visible = !0, this.timer = 0, this.x = t, this.y = e, this.velX = this.velocity * (.95 + .1 * Math.random()), 
            this.scale.x = 2, this.alpha = 1;
        }, e;
    }(Phaser.Sprite);
    e.GeyserPartClip = o;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(47), o = Phaser.Image, a = i(0), r = i(5), h = i(2), l = i(3), c = i(48), u = function(t) {
        function e(e, i) {
            var s = t.call(this, r.GraphicUtil.game, 0, 0) || this;
            s.parts = [], s.parts2 = [], s.inputEnabled = !1, s.skinId = a.Inventory.instance.getSkin();
            var n = l.AssetsStorage.instance, c = "bike_" + s.skinId + "_base";
            return s.image = new o(s.game, 0, 0, h.Atlases.Cars, c + "0000"), s.image.anchor.set(l.AssetsList.FRAMES_ANCHORX[s.skinId - 1], l.AssetsList.FRAMES_ANCHORY[s.skinId - 1]), 
            s.addChild(s.image), s.explodedImage = r.GraphicUtil.createImage(0, 0, 0, "Car" + s.skinId + "FrameExploded"), 
            s.explodedImage.visible = !1, s.addChild(s.explodedImage), s.boostAnim = r.GraphicUtil.game.add.sprite(0, 0, h.Atlases.Cars, "RocketAnim0000"), 
            s.boostAnim.animations.add("RocketAnim", Phaser.Animation.generateFrameNames("RocketAnim", 0, 5, "", 4)), 
            s.boostAnim.anchor.set(1, .5), s.boostAnim.animations.getAnimation("RocketAnim").play(30, !0), 
            s.boostAnim.x = -20, s.boostAnim.y = -10, s.addChildAt(s.boostAnim, 0), 
            s;
        }
        return s(e, t), e.prototype.update2 = function(t) {
            for (var i = 0; i < e.PART_COUNT; i++) {
                this.parts[i].update2(t);
                this.parts2[i].update2(t);
            }
        }, e.prototype.createSmokeParts = function() {
            for (var t = 0; t < e.PART_COUNT; t++) {
                var i = new n.SmokePartClip();
                this.parts[t] = i, this.parent.addChild(i);
            }
            this.partPos = 0, this.createFireParts();
        }, e.prototype.createFireParts = function() {
            for (var t = 0; t < e.PART_COUNT; t++) {
                var i = new c.FirePartClip(1.3);
                this.parts2[t] = i, this.parent.addChildAt(i, 0);
            }
            this.partPos2 = 0;
        }, e.prototype.emitFire = function(t, i) {
            if (5 === this.skinId) {
                this.parts2[this.partPos2].emit(t - 5 + 10 * Math.random(), i - 5 + 10 * Math.random()), 
                this.partPos2++, this.partPos2 >= e.PART_COUNT && (this.partPos2 = 0);
            }
        }, e.prototype.emitSmoke = function(t, i, s) {
            this.parts[this.partPos].emit(t, i, s), ++this.partPos >= e.PART_COUNT && (this.partPos = 0);
        }, e.PART_COUNT = 60, e;
    }(Phaser.Sprite);
    e.FrameGraphic = u;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(0), o = i(3), a = function(t) {
        function e() {
            var e = t.call(this, n.GraphicUtil.game, 0, 0) || this, i = o.AssetsStorage.instance.getByKey("Car4TrailPart");
            return e;
        }
        return s(e, t), e;
    }(Phaser.Sprite);
    e.TrailPart = a;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(49), o = i(0), a = i(2), r = function(t) {
        function e(e, i) {
            var s = t.call(this, o.GraphicUtil.game, 0, 0, a.Atlases.Cars, "Wheel_" + o.Inventory.instance.getSkin() + "_" + e.wheels.toString() + "0000") || this;
            return s.parts = [], s.anchor.set(.5), s;
        }
        return s(e, t), e.prototype.createGroundParts = function() {
            for (var t = 0; t < e.PART_COUNT; t++) {
                var i = new n.GroundPartClip();
                this.parts[t] = i, this.parent.addChild(i);
            }
            this.partPos = 0;
        }, e.prototype.emitGround = function(t, i, s, n) {
            var o = this.parts[this.partPos], a = e.PART_SPEED + e.PART_DELTA * Math.random(), r = Math.random() * e.ANGLE_DELTA;
            r = n ? s - r : s + r;
            var h = 2 * Math.PI * Math.random();
            o.emit(t + 8 * Math.cos(h), i + 8 * Math.cos(h), a * Math.cos(r), a * Math.sin(r)), 
            this.partPos++, this.partPos >= e.PART_COUNT && (this.partPos = 0), 
            this.hasParts = !0;
        }, e.prototype.update2 = function(t) {
            if (this.hasParts) {
                this.hasParts = !1;
                for (var i = 0; i < e.PART_COUNT; i++) {
                    var s = this.parts[i];
                    s.update2(t), s.anim.isPlaying && (this.hasParts = !0);
                }
            }
        }, e.prototype.restart = function() {
            if (this.hasParts) {
                for (var t = 0; t < e.PART_COUNT; t++) {
                    this.parts[t].visible = !1;
                }
                this.hasParts = !1;
            }
        }, e.PART_COUNT = 60, e.PART_SPEED = 128, e.PART_DELTA = 64, e.ANGLE_DELTA = .1 * Math.PI, 
        e;
    }(Phaser.Sprite);
    e.WheelGraphic = r;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t() {}
        return t;
    }();
    e.BgEl = s;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(0), o = function(t) {
        function e(e, i, s) {
            var o = t.call(this, n.GraphicUtil.game) || this;
            return o.x = e.params.x - i, o.y = e.params.y - s, o;
        }
        return s(e, t), e.prototype.dispose = function() {
            this.destroy();
        }, e;
    }(Phaser.Group);
    e.LandscapeShape = o;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(50), o = nape.geom.Vec2, a = i(0), r = i(38), h = i(8), l = i(2), c = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.MIN_AC_BR_TIME = 1, e.MAX_VEL_TIME = 2, e.maxVelTimer = 0, 
            e;
        }
        return s(e, t), e.prototype.restart = function() {
            this.suspendBack && (this.suspendBack.graphic.visible = !0), this.suspendFront && (this.suspendFront.graphic.visible = !0), 
            this.accelWithBrakeTimer = 0, this.maxVelTimer = 0, this.exploded = !1, 
            t.prototype.restart.call(this);
        }, e.prototype.applyDrive = function(t, e, i) {
            var s = this.controller.accell, n = this.controller.brake;
            this.accell = this.controller.accell;
            var o = this.accelTorque, a = this.maxAngularVel;
            if (this.deltaTorque > 0 && s) {
                var r = this.speed / this.wheelRadius;
                if (r < a) {
                    var h = void 0, l = .5, c = 2.5, u = 1 / 9, d = 4, p = .5 + 2.5 * r / a;
                    h = (1 / (p * p) - 1 / 9) / (4 - 1 / 9), o = this.accelTorque + h * this.deltaTorque;
                }
            }
            s && n ? this.accelWithBrakeTimer += t : (this.accelWithBrakeTimer > this.MIN_AC_BR_TIME && (this.maxVelTimer = this.MAX_VEL_TIME), 
            this.accelWithBrakeTimer = 0), this.brakePart = this.accelWithBrakeTimer / this.MIN_AC_BR_TIME, 
            this.brakePart > 1 && (this.brakePart = 1);
            var f;
            n ? (f = this.frontWheel.body, Math.abs(f.angularVel) < 1 && (this.brakeJoint.jointMin = this.brakeJoint.jointMax = f.rotation - this.frame.body.rotation, 
            this.brakeJoint.active = !0), f.angularVel *= .25, this.backWheel.brake(!0), 
            s || (this.backWheel.body.angularVel = 0)) : (this.brakeJoint.active = !1, 
            this.backWheel.brake(!1)), s ? (f = this.backWheel.body, this.maxVelTimer > 0 ? (f.angularVel < 1.2 * a && f.applyAngularImpulse(1.5 * t * o), 
            this.maxVelTimer -= t) : (f.angularVel < 0 && (f.angularVel *= .5), 
            f.angularVel < a && f.applyAngularImpulse(t * o))) : this.maxVelTimer = 0;
        }, e.prototype.explode = function() {
            if (!this.exploded) {
                this.suspendBack && (this.suspendBack.graphic.visible = !1), this.suspendFront && (this.suspendFront.graphic.visible = !1), 
                this.exploded = !0;
                var t;
                t = this.backWheel.body.position.sub(this.frame.body.position), 
                t.normalise(), t.muleq(500), this.backWheel.connect(!1), this.backWheel.body.velocity.addeq(t), 
                t.dispose(), t = this.frontWheel.body.position.sub(this.frame.body.position), 
                t.normalise(), t.muleq(500), this.frontWheel.connect(!1), this.frontWheel.body.velocity.addeq(t), 
                t.dispose(), t = o.fromPolar(100, -.5 * Math.PI), this.frame.body.velocity.addeq(t), 
                t.dispose(), r.CarExplodeObject.get().activate(this.frame.body.position.x, this.frame.body.position.y), 
                a.RacesData.data.camera.shake(), h.default.getInstance().play(l.Sounds.Explode2);
                var e = this.frame.graphic;
                e.image.visible = !1, e.explodedImage.visible = !0;
            }
        }, e.prototype.processDriverSpikes = function() {
            this.driver.pricessSpikes();
        }, e.prototype.processDriverGround = function() {
            this.dead || (this._drive = !1, this.dead = !0, this.driver.connectDriver(!1), 
            this.driver.disableMuscle(), this.driver.activateMirrorParts(!0), this.applyTilt(0, 0), 
            this.callbackDie && this.callbackDie.call(this.callbackContext));
        }, e.prototype.review = function() {
            this.suspendBack && (this.suspendBack.graphic.visible = !0), this.suspendFront && (this.suspendFront.graphic.visible = !0), 
            this.exploded = !1, this.brakeJoint && (this.brakeJoint.active = !1);
            var e = this.frame.graphic;
            e.image.visible = !0, e.explodedImage.visible = !1, t.prototype.review.call(this);
        }, e;
    }(n.CarObject);
    e.BikeObject = c;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.phys.BodyType, o = i(0), a = i(1), r = i(4), h = i(5), l = i(9), c = i(7), u = i(3), d = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.type = a.ObjectTypes.CAR, e;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null);
            var e = t;
            this.space = r.MaxGameCore.instance.getSpace(), this.graphic = h.GraphicUtil.createImageWithObj(null, u.AssetsStorage.instance.getByKey("car_corpse" + e.skinId.toString())), 
            this.body = o.NapeUtil.createPolyBody(u.AssetsStorage.instance.getByKey("car_corpse_points" + e.skinId.toString()), l.Materials.DEFAULT, c.Filters.WITH_EARTH_ONLY, n.DYNAMIC), 
            this.restart();
        }, e.prototype.activate = function(t, e, i, s) {
            this.body.position.set(t), this.body.rotation = e, this.body.velocity.set(i), 
            this.body.angularVel = s, this.graphic.visible = !0, this.body.space = this.space;
        }, e.prototype.restart = function() {
            this.deactivate();
        }, e.prototype.release = function() {
            t.prototype.release.call(this);
        }, e.prototype.deactivate = function() {
            this.graphic.visible = !1, this.body.space = null;
        }, e;
    }(o.GameObject);
    e.CorpseObject = d;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.constraint.AngleJoint, o = nape.constraint.PivotJoint, a = nape.geom.Vec2, r = i(0), h = i(6), l = i(18), c = i(8), u = i(2), d = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.parts = [], e.parts_mirror = [], e;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null);
        }, e.prototype.move = function(t, e) {
            var i = this.dx * t;
            this.body.shapes.at(0).localCOM.x = i, this.parts[3].move(e, 30 * h.default.TO_RAD), 
            this.parts[2].move(e, -45 * h.default.TO_RAD), this.parts[4].move(e, -45 * h.default.TO_RAD);
            var s = 15 * e * h.default.TO_RAD;
            this.angleJointLegStiff.jointMin = this.basePhaseLeg - this.deltaAngleLeg + s, 
            this.angleJointLegStiff.jointMax = this.basePhaseLeg + this.deltaAngleLeg + s, 
            this.angleJointLeg.jointMin = this.basePhaseLeg + s, this.angleJointLeg.jointMax = this.basePhaseLeg + s;
        }, e.prototype.release = function() {
            this.frameBody = null, this.head = null, this.pivotJointArm.body1 = null, 
            this.pivotJointArm.body2 = null, this.pivotJointArm.compound = null, 
            this.angleJointArm.body1 = null, this.angleJointArm.body2 = null, this.angleJointArm.compound = null, 
            this.angleJointArmStiff.body1 = null, this.angleJointArmStiff.body2 = null, 
            this.angleJointArmStiff.compound = null, this.pivotJointLeg.body1 = null, 
            this.pivotJointLeg.body2 = null, this.pivotJointLeg.compound = null, 
            this.angleJointLeg.body1 = null, this.angleJointLeg.body2 = null, this.angleJointLeg.compound = null, 
            this.angleJointLegStiff.body1 = null, this.angleJointLegStiff.body2 = null, 
            this.angleJointLegStiff.compound = null, this.weld.active = !1, this.weld.compound = null, 
            this.weld.body1 = null, this.weld.body2 = null, this.weld = null, t.prototype.release.call(this);
        }, e.prototype.restart = function() {
            this.spiked = !1;
        }, e.prototype.connect = function(t) {
            this.weld.active = t;
            for (var e = 0; e < this.parts.length; e++) {
                this.parts[e].connect(t);
            }
        }, e.prototype.stop = function() {
            l.NapeUtil.stopBody(this.body);
            for (var t = 0; t < this.parts.length; t++) {
                var e = this.parts[t];
                l.NapeUtil.stopBody(e.body);
            }
        }, e.prototype.review = function(t) {
            this.spiked = !1, this.move(0, 0), this.body.position.x = t.x + this.body.userData.dx, 
            this.body.position.y = t.y + this.body.userData.dy, this.body.rotation = 0;
            for (var e = 0; e < this.parts.length; e++) {
                var i = this.parts[e].body;
                i.position.x = t.x + i.userData.dx, i.position.y = t.y + i.userData.dy, 
                i.rotation = i.userData.dr, i.allowMovement = i.allowRotation = !0, 
                this.parts_mirror[e] && (i = this.parts_mirror[e].body, i.allowMovement = i.allowRotation = !0);
            }
        }, e.prototype.disableMuscle = function() {
            for (var t = this.parts.length, e = 0; e < t; e++) this.parts[e].disableMuscles();
        }, e.prototype.activateMirrorParts = function(t) {
            for (var e = this.parts.length, i = 0; i < e; i++) {
                var s = this.parts[i], n = this.parts_mirror[i];
                n && (t && (l.NapeUtil.stopBody(n.body), n.body.position.set(s.body.position), 
                n.body.rotation = s.body.rotation), n.body.compound = t ? n.compound : null, 
                n.connect(t), n.graphic.visible = t);
            }
        }, e.prototype.connectArm = function(t, e, i, s, r) {
            var h = a.get(i + e.x, s + e.y), l = this.frameBody.worldPointToLocal(h), c = t.body.worldPointToLocal(h);
            this.pivotJointArm = new o(this.frameBody, t.body, l, c), this.pivotJointArm.compound = this.frameBody.compound;
            var u = t.body.rotation - this.frameBody.rotation;
            this.basePhaseArm = u, this.angleJointArm = new n(this.frameBody, t.body, u, u, 1), 
            this.angleJointArm.stiff = !1, this.angleJointArm.damping = 50, this.angleJointArm.frequency = 50, 
            this.angleJointArm.compound = this.frameBody.compound, this.deltaAngleArm = r, 
            this.angleJointArmStiff = new n(this.frameBody, t.body, u - r, u + r, 1), 
            this.angleJointArmStiff.compound = this.frameBody.compound, l.dispose(), 
            c.dispose(), h.dispose();
        }, e.prototype.connectLeg = function(t, e, i, s, r) {
            var h = a.get(i + e.x, s + e.y), l = this.frameBody.worldPointToLocal(h), c = t.body.worldPointToLocal(h);
            this.pivotJointLeg = new o(this.frameBody, t.body, l, c), this.pivotJointLeg.compound = this.frameBody.compound;
            var u = t.body.rotation - this.frameBody.rotation;
            this.basePhaseLeg = u, this.angleJointLeg = new n(this.frameBody, t.body, u, u, 1), 
            this.angleJointLeg.stiff = !1, this.angleJointLeg.damping = 100, this.angleJointLeg.frequency = 50, 
            this.angleJointLeg.compound = this.frameBody.compound, this.deltaAngleLeg = r, 
            this.angleJointLegStiff = new n(this.frameBody, t.body, u - r, u + r, 1), 
            this.angleJointLegStiff.compound = this.frameBody.compound, l.dispose(), 
            c.dispose(), h.dispose();
        }, e.prototype.connectDriver = function(t) {
            this.pivotJointArm && (this.pivotJointArm.active = t), this.angleJointArm && (this.angleJointArm.active = t), 
            this.angleJointArmStiff && (this.angleJointArmStiff.active = t), this.pivotJointLeg && (this.pivotJointLeg.active = t), 
            this.angleJointLeg && (this.angleJointLeg.active = t), this.angleJointLegStiff && (this.angleJointLegStiff.active = t);
        }, e.prototype.pricessSpikes = function() {
            this.spiked || (this.spiked = !0, c.default.getInstance().play(u.Sounds.DriverSpikes));
        }, e;
    }(r.GameObject);
    e.DriverObject = d;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.geom.Ray, o = nape.geom.Vec2, a = i(0), r = i(18), h = i(4), l = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.END_GROUND_COLLISION_DELAY = .1, e.maxFlipVel = 3, e.fire = null, 
            e.type = a.ObjectTypes.CAR, e;
        }
        return s(e, t), e.prototype.create = function(e) {
            void 0 === e && (e = null), t.prototype.create.call(this, e), this.space = h.MaxGameCore.instance.getSpace();
            var i = e;
            this.wheelBackDx = i.wheelBackDx, this.wheelFrontDx = i.wheelFrontDx, 
            this.wheelDy = Math.max(i.axisBackY + i.axisBackLen + i.wheelBackR, i.axisFrontY + i.axisFrontLen + i.wheelFrontR), 
            this.ray = new n(o.weak(), o.weak(0, 1)), r.NapeUtil.setupStartPos(this.body), 
            this.localSmokePos = o.get(-43, -16), this.localFirePos = o.get(5, -55), 
            this.effector = new a.BodyEffector(this.body), this.restart();
        }, e.prototype.update = function(t) {
            void 0 === t && (t = 0);
            for (var e = !1, i = this.body.arbiters.iterator(); i.hasNext(); ) {
                var s = i.next();
                if (s.isCollisionArbiter()) {
                    if ((s.body1 === this.body ? s.body2 : s.body1).userData.isGround) {
                        e = !0;
                        break;
                    }
                }
            }
            e ? (this.endGroundCollisionDelay = 0, this.hasGround = !0) : this.hasGround && 0 === this.endGroundCollisionDelay && (this.endGroundCollisionDelay = this.END_GROUND_COLLISION_DELAY), 
            this.hasGround && this.endGroundCollisionDelay > 0 && (this.endGroundCollisionDelay -= t, 
            this.endGroundCollisionDelay <= 0 && (this.hasGround = !1)), this.graphic.update(t), 
            this.effector.update(t);
        }, e.prototype.restart = function() {
            r.NapeUtil.stopBody(this.body), r.NapeUtil.resetStartPos(this.body), 
            r.NapeUtil.clearUserData(this.body), r.NapeUtil.setupStartPos(this.body), 
            this.effector.reset(), this.body.userData.reviewX = this.body.position.x, 
            this.body.userData.reviewY = this.body.position.y;
        }, e.prototype.release = function() {
            this.localSmokePos.dispose(), this.localSmokePos = null, this.localFirePos = null, 
            r.NapeUtil.disposeBody(this.body), this.body = null, this.effector.dispose(), 
            this.effector = null, t.prototype.release.call(this);
        }, e.prototype.review = function() {
            this.body.position.setxy(this.body.userData.reviewX, this.body.userData.reviewY), 
            this.body.rotation = 0;
        }, e;
    }(a.GameObject);
    e.FrameObject = l;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.geom.Vec2, o = i(1), a = i(0), r = i(18), h = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.type = o.ObjectTypes.CAR_PART, e;
        }
        return s(e, t), e.prototype.restart = function() {
            this.timer = 0, this.hide();
        }, e.prototype.create = function(t) {
            void 0 === t && (t = null), this.space = this.body.space, this.localPos = t, 
            this.body.userData.graphicEx = this.graphic, this.restart();
        }, e.prototype.put = function(t) {
            var i = t.localPointToWorld(this.localPos, !1);
            this.body.position.set(i), i.dispose(), this.body.rotation = t.rotation % (2 * Math.PI);
            var s = -.25 * Math.PI - .5 * Math.PI * Math.random();
            this.localPos.x > 0 ? s += .25 * Math.PI : s -= .25 * Math.PI;
            var o = 250, a = n.fromPolar(250, s);
            a.addeq(t.velocity), this.body.velocity.set(a), a.dispose(), this.body.angularVel = 2 * Math.random() - 1, 
            this.body.space = this.space, this.graphic.visible = !0, this.graphic.position.set(this.body.position.x, this.body.position.y), 
            this.graphic.rotation = this.body.rotation, this.timer = e.LIFE_TIME;
        }, e.prototype.hide = function() {
            this.body.space = null, this.graphic.visible = !1;
        }, e.prototype.release = function() {
            this.localPos = null, this.body.space = null, this.space = null, r.NapeUtil.disposeBody(this.body), 
            this.body = null;
        }, e.prototype.update = function(t) {
            void 0 === t && (t = 0), this.timer > 0 && (this.timer -= t, this.timer <= 0 && (a.RaceCamera.inCamera(this.graphic.x, this.graphic.y, 32) ? this.timer = e.LIFE_TIME : this.hide()));
        }, e.LIFE_TIME = 2, e;
    }(a.GameObject);
    e.PartObject = h;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(0), o = i(1), a = i(18), r = i(37), h = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.landFlyTime = 0, e.DISABLECCD_OFF_TIME = .25, e.DISABLECCD_ON_TIME = .05, 
            e.hasGround = !1, e.endGroundCollisionDelay = 0, e.END_GROUND_COLLISION_DELAY = .25, 
            e.START_SPIN_FRICTION = .01, e.START_SPIN_DELAY = 1, e.SMOKE_INIT_DELTA = 250, 
            e.isPlayer = !0, e.braked = !1, e.type = o.ObjectTypes.CAR, e;
        }
        return s(e, t), e.prototype.create = function(e) {
            void 0 === e && (e = null), t.prototype.create.call(this, e), this.friction = this.material.dynamicFriction, 
            this.circle = this.body.shapes.at(0), this.radius = this.circle.radius, 
            a.NapeUtil.setupStartPos(this.body), this.freq = this.distanceJoint.frequency, 
            this.jointMax = this.distanceJoint.jointMax, this.jointMin = this.distanceJoint.jointMin, 
            this.lineMax = this.lineJoint.jointMax, this.effector = new n.BodyEffector(this.body), 
            this.restart();
        }, e.prototype.restart = function() {
            this.body.constraints.length > 0 && (this.body.constraints.at(0).active = !1, 
            this.body.constraints.at(1).active = !1), this.flyTime = 0, this.material.staticFriction = this.material.dynamicFriction = this.friction, 
            this.body.disableCCD = !0, this.disableOnDelay = 0, this.startSpinDelay = 0, 
            a.NapeUtil.stopBody(this.body), a.NapeUtil.resetStartPos(this.body), 
            this.body.constraints.length > 0 && (this.body.constraints.at(0).active = !0, 
            this.body.constraints.at(1).active = !0), this.brakeJoint && (this.brakeJoint.active = !1), 
            this.trail && this.trail.init(this.body.position.x, this.body.position.y), 
            this.effector.reset();
        }, e.prototype.release = function() {
            this.lineJoint.compound = null, this.lineJoint.body1 = null, this.lineJoint.body2 = null, 
            this.lineJoint = null, this.distanceJoint.compound = null, this.distanceJoint.body1 = null, 
            this.distanceJoint.body2 = null, this.distanceJoint = null, a.NapeUtil.disposeBody(this.body), 
            this.body = null, this.circle = null, this.trail = null, this.effector.dispose(), 
            this.effector = null, t.prototype.release.call(this);
        }, e.prototype.update = function(t) {
            void 0 === t && (t = 0), this.startSpinDelay > 0 && (this.startSpinDelay -= t, 
            this.startSpinDelay <= 0 ? this.material.staticFriction = this.material.dynamicFriction = this.friction : this.startSpinDelay < .5 * this.START_SPIN_DELAY && (this.material.staticFriction = this.START_SPIN_FRICTION + (this.friction - this.START_SPIN_FRICTION) * (.5 * this.START_SPIN_DELAY - this.startSpinDelay) / (.5 * this.START_SPIN_DELAY), 
            this.material.dynamicFriction = this.material.staticFriction));
            for (var e = !1, i = this.body.arbiters.iterator(), s = 0, n = 0, o; i.hasNext(); ) {
                var a = i.next();
                if (a.isCollisionArbiter()) {
                    if ((a.body1 === this.body ? a.body2 : a.body1).userData.isGround) {
                        e = !0;
                        var r = a.collisionArbiter.contacts.at(0).position;
                        s = r.x, n = r.y, o = a.collisionArbiter.normal.angle, a.body1 === this.body && (o += Math.PI);
                        break;
                    }
                }
            }
            if (e && this.graphic && this.isPlayer && 4 !== this.skinId) {
                var h = this.body.velocity.length, l = this.body.angularVel * this.radius;
                Math.abs(l) - Math.abs(h) > this.SMOKE_INIT_DELTA && (this.graphic.emitGround(s, n, o, l > 0), 
                this.graphic.emitGround(s, n, o, l > 0), this.graphic.emitGround(s, n, o, l > 0));
            }
            e ? (this.endGroundCollisionDelay = 0, this.hasGround = !0, this.landFlyTime = this.flyTime, 
            this.flyTime = 0) : this.hasGround && 0 === this.endGroundCollisionDelay && (this.endGroundCollisionDelay = this.END_GROUND_COLLISION_DELAY), 
            this.hasGround ? (this.disableOnDelay > 0 && (this.disableOnDelay -= t, 
            this.disableOnDelay <= 0 && (this.disableOnDelay = 0, this.body.disableCCD = !0)), 
            this.endGroundCollisionDelay > 0 && (this.endGroundCollisionDelay -= t, 
            this.endGroundCollisionDelay <= 0 && (this.hasGround = !1))) : (this.flyTime += t, 
            this.flyTime > this.DISABLECCD_OFF_TIME && (0 === this.disableOnDelay && (this.body.disableCCD = !1), 
            this.disableOnDelay = this.DISABLECCD_ON_TIME)), this.isPlayer && this.graphic.update2(t), 
            this.trail && this.trail.emit(this.body.position.x, this.body.position.y), 
            this.effector.update(t);
        }, e.prototype.startSpin = function() {
            this.distanceJoint.frequency = this.freq, this.startSpinDelay = this.START_SPIN_DELAY;
        }, e.prototype.brake = function(t) {
            t ? this.braked || (this.circle.material = this.brakeMaterial, this.body.shapes.remove(this.circle), 
            this.body.shapes.add(this.circle)) : this.braked && (this.circle.material = this.material, 
            this.body.shapes.remove(this.circle), this.body.shapes.add(this.circle)), 
            this.braked = t;
        }, e.prototype.connect = function(t) {
            this.body.constraints.length > 1 && (this.body.constraints.at(0).active = t, 
            this.body.constraints.at(1).active = t), t && this.trail && this.trail.init(this.body.position.x, this.body.position.y);
        }, e.prototype.createTrail = function() {
            this.trail = new r.TrailParticlesSystem(), this.trail.init(this.body.position.x, this.body.position.y);
        }, e;
    }(n.GameObject);
    e.WheelObject = h;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(0), o = i(1), a = i(3), r = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.PART_1 = -.2, e.PART_2 = -.4, e.type = o.ObjectTypes.BG, e;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null);
            var e = a.AssetsStorage.instance;
            this.graphic = n.GraphicUtil.game.add.group();
            var i = new a.SpriteData(e.getByKey("Bg0"));
            this.layer0 = i.bitmapData, this.graphic.addChild(this.layer0);
            var s = n.GraphicUtil.currentTheme, o = null;
            0 === s && (i = new a.SpriteData(e.getByKey("Bg1"))) && (this.layer1 = i.bitmapData, 
            this.layer1W = i.rect.width, this.layer1Rect = i.rect.clone(this.layer1Rect), 
            this.graphic.addChild(this.layer1), o = i.bitmapData, o.x = this.layer1Rect.width - 1, 
            this.layer1.addChild(o), o = i.bitmapData, o.x = 2 * (this.layer1Rect.width - 1), 
            this.layer1.addChild(o), o = i.bitmapData, o.x = 3 * (this.layer1Rect.width - 1), 
            this.layer1.addChild(o), o = i.bitmapData, o.x = 4 * (this.layer1Rect.width - 1), 
            this.layer1.addChild(o), o = i.bitmapData, o.x = 5 * (this.layer1Rect.width - 1), 
            this.layer1.addChild(o), this.layer1.y = 125), 1 !== s && (i = new a.SpriteData(e.getByKey("Bg2"))) && (this.layer2 = i.bitmapData, 
            this.layer2W = i.rect.width, this.layer2Rect = i.rect.clone(this.layer2Rect), 
            this.graphic.addChild(this.layer2), o = i.bitmapData, o.x = this.layer2Rect.width - 1, 
            this.layer2.addChild(o), o = i.bitmapData, o.x = 2 * (this.layer2Rect.width - 1), 
            this.layer2.addChild(o), o = i.bitmapData, o.x = 3 * (this.layer2Rect.width - 1), 
            this.layer2.addChild(o), o = i.bitmapData, o.x = 4 * (this.layer2Rect.width - 1), 
            this.layer2.addChild(o), o = i.bitmapData, o.x = 5 * (this.layer2Rect.width - 1), 
            this.layer2.addChild(o), this.layer2.y = 135), this.startDx = Math.random() * this.layer2W;
        }, e.prototype.update = function(t) {
            void 0 === t && (t = 0);
            var e = n.RacesData.TARGET_X + this.startDx;
            this.layer1 && this.updateLayer(e, this.PART_1, this.layer1, this.layer1W), 
            this.layer2 && this.updateLayer(e, this.PART_2, this.layer2, this.layer2W);
        }, e.prototype.updateLayer = function(t, e, i, s) {
            var n = -t * e % s;
            i.x = -n;
        }, e.prototype.restart = function() {}, e.EL_COUNT = [ 0, 0, 0 ], e;
    }(n.GameObject);
    e.BgObject = r;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(51), o = function(t) {
        function e(e) {
            return t.call(this, e) || this;
        }
        return s(e, t), e.prototype.create = function(e) {
            void 0 === e && (e = null), this.id = e.params.id, t.prototype.create.call(this, e);
        }, e.prototype.activate = function(t) {
            void 0 === t && (t = !0), this.graphic.visible = !t;
        }, e.prototype.isActive = function() {
            return !0;
        }, e;
    }(n.DecorObject);
    e.DecorActObject = o;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(0), o = i(1), a = function(t) {
        function e(e) {
            var i = t.call(this) || this;
            return i.type = e ? o.ObjectTypes.LANDSCAPE : o.ObjectTypes.FRONT, i;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null);
            var e = t.className;
            2 === n.RacesData.map.settings.theme && (this.type = o.ObjectTypes.LANDSCAPE_BACK);
            var i = e.indexOf("_dup");
            i >= 0 && (e = e.substring(0, i));
            var s = n.GraphicUtil.game.add.group();
            s.x = t.params.x, s.y = t.params.y, isNaN(t.params.scaleX) || (s.scale.x = t.params.scaleX), 
            isNaN(t.params.scaleY) || (s.scale.y = t.params.scaleY), s.rotation = t.params.rotation, 
            this.graphic = s;
        }, e;
    }(n.GameObject);
    e.DecorMultiObject = a;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(0), o = function(t) {
        function e() {
            return t.call(this) || this;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null);
        }, e;
    }(n.GameObject);
    e.VectorDecor = o;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(0), o = i(1), a = i(5), r = i(4), h = i(3), l = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.create(), e;
        }
        return s(e, t), e.get = function() {
            return e.pool.length > 0 ? e.pool.pop() : new e();
        }, e.prototype.create = function(t) {
            void 0 === t && (t = null), this.type = o.ObjectTypes.EFFECT, this.graphic = a.GraphicUtil.createMovieClip(null, h.AssetsStorage.instance.getByKey("glass_exp_anim"), 30, !1), 
            this.graphic.completeCallback = this.animComplete, this.graphic.scaleX = this.graphic.scaleY = 2, 
            this.graphic.visible = !1, r.MaxGameCore.instance.add(this);
        }, e.prototype.animComplete = function(t) {
            this.active = !1, this.graphic.visible = !1, null != this.completeCallback && (this.completeCallback(), 
            this.completeCallback = null), e.pool[e.pool.length] = this;
        }, e.prototype.activate = function(t, e, i) {
            void 0 === i && (i = null), this.active = !0, this.graphic.x = t, this.graphic.y = e, 
            this.graphic.visible = !0, this.completeCallback = i;
        }, e.prototype.restart = function() {
            this.active && (this.graphic.visible = !1, this.active = !1, this.completeCallback = null, 
            e.pool[e.pool.length] = this);
        }, e.prototype.update = function(t) {
            void 0 === t && (t = 0), this.active && this.graphic.update(t);
        }, e.prototype.release = function() {
            this.completeCallback = null, t.prototype.release.call(this);
        }, e.pool = [], e;
    }(n.GameObject);
    e.GlassExplodeObject = l;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(52), o = nape.geom.Vec2, a = nape.phys.BodyType, r = i(0), h = i(4), l = i(5), c = i(11), u = i(7), d = i(12), p = i(1), f = i(6), y = i(9), g = i(3), m = i(8), v = i(2), b = function(t) {
        function e() {
            var i = t.call(this) || this;
            return i.switchOffDelay = 0, i.isCrashed = !1, e.lastCrackTime = 0, 
            i;
        }
        return s(e, t), e.getParts = function() {
            var t = e.pool[e.poolPos];
            return e.poolPos++, e.poolPos >= e.POOL_SIZE && (e.poolPos = 0), t;
        }, e.prototype.create = function(t) {
            void 0 === t && (t = null), this.step = d.default.STEP, this.type = p.ObjectTypes.OBJECT, 
            this.space = h.MaxGameCore.instance.getSpace();
            var e = t.params;
            this.safeId = e.safeId, this.ttl = e.ttl;
            var i = g.AssetsStorage.instance;
            this.className = t.className;
            var s = i.getByKey(this.className + "_data"), n = e.x, o = e.y, m = t.params.rotation * f.default.TO_RAD, v = u.Filters.GROUND;
            this.bodyW = s.w, this.bodyHHalf = .5 * s.h, this.body = r.NapeUtil.createRectBodyWH(a.STATIC, v, !1, s.w, s.h, n, o, m, null, y.Materials.DEFAULT), 
            this.body.cbTypes.add(c.CbTypes.GLASS), this.body.cbTypes.add(c.CbTypes.GROUND), 
            this.body.userData.collideCallback = this.processCollide, this.body.userData.collideCallbackContext = this;
            var b = l.GraphicUtil.createImageWithObj(e, this.className);
            this.graphic = b, this.className.indexOf("Crashed") >= 0 && (this.createParts(this.className), 
            this.isCrashed = !0, this.partScale = "GlassCrashed0" === this.className ? 1 : .5);
        }, e.prototype.createParts = function(t) {
            if (null == e.pool) {
                e.pool = [];
                for (var i = 0; i < e.POOL_SIZE; i++) {
                    for (var s = [], o = 0; o < e.VECTOR_SIZE; o++) {
                        var a = new n.GlassBlockPart(o, "GlassCrashed0_");
                        a.create(), h.MaxGameCore.instance.add(a), a.restart(), 
                        s[o] = a;
                    }
                    e.pool[i] = s;
                }
            }
        }, e.prototype.update = function(t) {
            void 0 === t && (t = 0), this.switchOffDelay > 0 && (this.switchOffDelay -= t, 
            this.switchOffDelay <= 0 && this.switchOff());
        }, e.prototype.restart = function() {
            this.switchOffDelay = 0, this.collided = !1, this.body.space = this.space, 
            this.graphic.visible = !0, this.graphic.alpha = 1, this.graphic.scale.x = 1, 
            this.graphic.scale.y = 1;
        }, e.prototype.release = function() {
            this.space = null, this.clearPool(), t.prototype.release.call(this);
        }, e.prototype.clearPool = function() {
            if (null !== e.pool) {
                for (var t = 0; t < e.pool.length; t++) e.pool[t].splice(0, e.pool[t].length), 
                e.pool[t] = null;
                e.pool.splice(0, e.pool.length), e.pool = null;
            }
        }, e.prototype.review = function() {
            this.restart();
        }, e.prototype.switchOff = function() {
            this.body.space = null, this.graphic.visible = !1, this.isCrashed && this.crashGlass();
        }, e.prototype.processCollide = function(t, e) {
            e.collided || (e.collided = !0, e.isCrashed && (e.collidePos = t.copy(), 
            e.explodeX = e.collidePos.x, e.explodeY = e.collidePos.y + e.bodyHHalf, 
            e.switchOffDelay = e.ttl));
        }, e.prototype.crashGlass = function() {
            if (r.RaceCamera.inCamera(this.explodeX, this.explodeY, 256)) {
                var t = new Date().getTime();
                t - e.lastCrashTime > e.MIN_CRASH_DELTA && (e.lastCrashTime = t, 
                m.default.getInstance().play(v.Sounds.GlassCrash));
            }
            var i = e.getParts(), s = i.length, n = o.get();
            n.setxy(-.25 * this.bodyW + .5 * Math.random() * this.bodyW, this.bodyHHalf);
            var a = this.collidePos;
            a.y += 2 * this.bodyHHalf;
            for (var h = e.PARTS_DATA[this.className], l = this.body.rotation, c = 0; c < s; c++) {
                var u = i[c];
                n.setxy(h[c].x, h[c].y);
                var d = this.body.localPointToWorld(n);
                u.activate(d, l, this.partScale);
                var p = o.get(u.body.position.x + .5 * Math.random() - a.x, u.body.position.y - a.y);
                p.normalise(), p.length = 5, d.dispose(), u.body.applyImpulse(p, a), 
                p.dispose();
            }
            n.dispose(), a.dispose();
        }, e.lastCrashTime = 0, e.MIN_CRASH_DELTA = 200, e.PARTS_DATA = {
            GlassCrashed0: [ {
                x: -47,
                y: -6
            }, {
                x: -35,
                y: 2
            }, {
                x: 13,
                y: 2
            }, {
                x: 48,
                y: 2
            }, {
                x: 47,
                y: -4
            }, {
                x: 4,
                y: -4
            } ],
            GlassCrashed1: [ {
                x: -23,
                y: -6
            }, {
                x: -17,
                y: 2
            }, {
                x: 7,
                y: 2
            }, {
                x: 25,
                y: 2
            }, {
                x: 24,
                y: -4
            }, {
                x: 3,
                y: -4
            } ]
        }, e.POOL_SIZE = 10, e.VECTOR_SIZE = 6, e.poolPos = 0, e;
    }(r.GameObject);
    e.GlassBlock = b;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = Phaser.Point, o = i(0), a = i(1), r = i(6), h = i(53), l = i(5), c = function(t) {
        function e() {
            return t.call(this) || this;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null);
            var e = t.params, i = t.className, s = i.indexOf("BonesPather") >= 0, c = !1;
            s && (c = !0 === e.isPillar) && (e.physic = !1);
            var u = o.RacesData.map.settings.theme;
            if (3 === e.lineId && 0 === u ? this.type = a.ObjectTypes.FRONT : 3 === e.lineId && 1 === u ? this.type = a.ObjectTypes.OBJECT : this.type = a.ObjectTypes.LANDSCAPE, 
            0 !== e.rotation) {
                var d = r.default.normalizeVertices(t);
                t = d, e = d.params;
            }
            var p = e.vertices, f = p.length, y = e.x, g = e.y;
            (s && !c || !0 === e.physic) && (this.body = h.PhysicUtil.createGroundBody(t)), 
            !0 === e.physic && (this.body = h.PhysicUtil.createGroundBody(t));
            var m = [], v = 0, b, x, _, w;
            for (w = 0; w < f; w++) {
                b = p[w], 0 === w && (x = b.x, _ = b.y);
                var P = new n(b.x - x, b.y - _);
                m.push(P), P.y > v && (v = P.y);
            }
            if (y += x, g += _, s && (e.shape = !1, e.line = !0, e.lineId = 13), 
            !0 !== e.shape && !0 !== e.line || (this.graphic = l.GraphicUtil.createGround(y, g, m, e.line, e.shape, v, e.lineId)), 
            !0 === e.camera) {
                f = m.length;
                var C = e.cameraOffsetY;
                for (w = 0; w < f; w++) m[w].x += y, m[w].y += g + C;
                o.CameraPathes.instance.addPathByPoints(m);
            }
        }, e;
    }(o.GameObject);
    e.GroundObject = c;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(0), o = i(1), a = i(6), r = i(4), h = i(9), l = i(7), c = i(11), u = i(5), d = i(10), p = i(3), f = function(t) {
        function e() {
            return t.call(this) || this;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null), this.type = o.ObjectTypes.LANDSCAPE, this.space = r.MaxGameCore.instance.getSpace();
            var e = t.params;
            if (this.safeId = e.safeId, 0 !== e.rotation) {
                var i = a.default.normalizeVertices(t);
                t = i, e = i.params;
            }
            var s = e.vertices, f = s.length, y;
            if (0 !== e.rotation) {
                var g = a.default.TO_RAD * e.rotation;
                for (y = 0; y < f; y++) {
                    var m = s[y].x, v = s[y].y;
                    if (0 === m && 0 === v); else {
                        var b = Math.atan2(v, m), x = Math.sqrt(m * m + v * v);
                        b += g, s[y].x = Math.cos(b) * x, s[y].y = Math.sin(b) * x;
                    }
                }
            }
            var _ = e.type, w = 0, P = 0;
            if (e.physic) {
                var C = t.params.shapeH;
                4 !== _ && 5 !== _ && 6 !== _ || (e.shapeH = 20, C = 20), this.body = 3 === _ || 7 === _ ? n.NapeUtil.createPatherBody(t, h.Materials.GROUND, l.Filters.NOTHING, C) : n.NapeUtil.createPatherBody(t, h.Materials.GROUND, l.Filters.GROUND, C), 
                4 === _ || 5 === _ || 6 === _ ? this.body.cbTypes.add(c.CbTypes.SPIKES) : this.body.cbTypes.add(c.CbTypes.GROUND), 
                this.body.userData.isGround = !0, this.body.space = this.space, 
                w = e.x - this.body.position.x, P = e.y - this.body.position.y;
            }
            var T = t.className.indexOf("PillarPather") >= 0, S;
            if (T || e.graphic) {
                S = T ? "pillar_line" + _.toString() : 4 === _ || 5 === _ || 6 === _ ? "road_line9" : "road_line" + (_ + 5).toString();
                var A = p.AssetsStorage.instance.getByKey(S);
                if (A) {
                    var E = u.GraphicUtil.game.add.group();
                    E.inputEnableChildren = !1, f = s.length;
                    var I = [], M = void 0, O = void 0;
                    for (y = 0; y < f; y++) I[I.length] = new d.Point(s[y].x + w, s[y].y + P), 
                    T && (0 === y && (M = Math.atan2(s[y + 1].y - s[y].y, s[y + 1].x - s[y].x)), 
                    y === f - 2 && (O = Math.atan2(s[y + 1].y - s[y].y, s[y + 1].x - s[y].x)));
                    n.Drawing.drawBitmapPath2(A, E, I), this.body ? (E.x = this.body.position.x, 
                    E.y = this.body.position.y) : (E.x = e.x, E.y = e.y), this.graphic = E;
                }
            }
            this.body && this.body.isDynamic() && (n.NapeUtil.setupStartPos(this.body), 
            this.body.userData.graphic = this.graphic);
        }, e.prototype.restart = function() {
            this.body && this.body.isDynamic() && (n.NapeUtil.stopBody(this.body), 
            n.NapeUtil.resetStartPos(this.body));
        }, e.prototype.release = function() {
            this.space = null, t.prototype.release.call(this);
        }, e.prototype.review = function() {
            this.restart();
        }, e;
    }(n.GameObject);
    e.PlankObject = f;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.constraint.PivotJoint, o = nape.geom.Vec2, a = nape.phys.BodyType, r = i(0), h = i(1), l = i(6), c = i(4), u = i(9), d = i(7), p = i(11), f = i(5), y = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.id = -1, e.removeOnToogle = !0, e.skipRevive = !1, e;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null), this.space = c.MaxGameCore.instance.getSpace();
            var e = t.params, i = e.layer, s = t.className.indexOf("Finish") >= 0;
            this.type = s || 1 === i ? h.ObjectTypes.LANDSCAPE_SHAPE : h.ObjectTypes.LANDSCAPE, 
            s || (this.id = e.id, this.safeId = e.safeId, this.safeId <= -10 && (this.skipRevive = !0), 
            null !== e.rem && !1 === e.rem && (this.removeOnToogle = !1)), this.isStatic = s || e.isStatic;
            var n = e.x, y = e.y;
            if (s || !0 === e.physic) {
                var g = void 0;
                s ? g = u.Materials.DEFAULT : 1 === e.density ? g = u.Materials.GROUND : (g = u.Materials.GROUND.copy(), 
                g.density = e.density);
                var m = void 0;
                if (m = s ? d.Filters.SENSOR : !0 === e.plr ? d.Filters.PLAYER_ONLY : !0 === e.ignore ? d.Filters.NOTHING : d.Filters.GROUND, 
                this.body = r.NapeUtil.createPolyBody(e, g, m, this.isStatic ? a.STATIC : a.DYNAMIC), 
                this.body.userData.isGround = !0, this.body.cbTypes.add(p.CbTypes.GROUND), 
                s) {
                    for (var v = this.body.shapes.iterator(); v.hasNext(); ) {
                        v.next().sensorEnabled = !0;
                    }
                    this.body.cbTypes.add(p.CbTypes.ZONE_FINISH);
                } else this.body.cbTypes.add(p.CbTypes.GROUND), 3 === i && this.body.cbTypes.add(p.CbTypes.SAW), 
                9 === i && this.body.cbTypes.add(p.CbTypes.SPIKES);
                this.body.align(), !0 === e.isWheel && (this.body.userData.isWheel = !0);
            }
            if (s || !0 === e.graphic) {
                var b = 0, x = 0;
                this.body && (b = -this.body.position.x + n, x = -this.body.position.y + y);
                var _ = f.GraphicUtil.createLandscapeShape(t, b, x, s);
                this.graphic = _;
            }
            if (this.body) {
                if (0 !== e.rotation) {
                    this.body.isDynamic() || (this.body.space = null);
                    var w = o.get(n, y);
                    this.body.rotate(w, l.default.TO_RAD * e.rotation), w.dispose(), 
                    this.body.isDynamic() || (this.body.space = this.space);
                }
                this.graphic && (this.graphic.x = this.body.position.x, this.graphic.y = this.body.position.y, 
                this.graphic, r.LandscapeShape, this.graphic.rotation = this.body.rotation), 
                this.body.space = c.MaxGameCore.instance.getSpace();
            } else this.graphic.rotation = l.default.TO_RAD * e.rotation;
            this.body && !this.isStatic && (r.NapeUtil.setupStartPos(this.body), 
            this.graphic instanceof r.LandscapeShape ? this.body.userData.graphic = this.graphic : this.body.userData.graphicEx = this.graphic), 
            this.removeOnToogle || this.id >= 0 && (this.activate(!1), this.graphic.visible = !0);
        }, e.prototype.release = function() {
            if (e.textures) {
                for (var i in e.textures) e.textures[i] && (e.textures[i] = null);
                e.textures = null;
            }
            this.space = null, t.prototype.release.call(this);
        }, e.prototype.activate = function(t) {
            if (void 0 === t && (t = !0), this.removeOnToogle) {
                if (this.graphic && (this.graphic.visible = !1), this.body) {
                    for (var e = this.body.constraints.iterator(); e.hasNext(); ) {
                        var i = e.next();
                        i instanceof n && (i.active = !1);
                    }
                    this.body.space = null;
                }
            } else this.body && this.body.constraints.length <= 0 && (this.body.space = t ? this.space : null), 
            this.graphic.visible = t;
        }, e.prototype.restart = function() {
            var t, e;
            if (this.removeOnToogle) {
                if (this.graphic && (this.graphic.visible = !0), this.body) for (this.body.space = this.space, 
                t = this.body.constraints.iterator(); t.hasNext(); ) (e = t.next()) instanceof n && (e.active = !0);
            } else this.id >= 0 && this.activate(!1);
            this.body && !this.isStatic && (r.NapeUtil.stopBody(this.body), r.NapeUtil.resetStartPos(this.body));
        }, e.prototype.review = function() {
            this.skipRevive && this.body && this.body.isKinematic() || this.restart();
        }, e.prototype.isActive = function() {
            return !0;
        }, e;
    }(r.GameObject);
    e.ShaperObject = y;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.geom.Vec2, o = nape.phys.BodyType, a = i(0), r = i(6), h = i(1), l = i(11), c = i(7), u = i(9), d = i(4), p = i(112), f = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.id = -1, e;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null), this.type = h.ObjectTypes.LANDSCAPE;
            var e = t.params;
            this.id = e.id;
            var i = e.x, s = e.y, f;
            f = u.Materials.GROUND;
            var y = c.Filters.WATER;
            this.body = a.NapeUtil.createPolyBody(e, f, y, o.STATIC), this.body.cbTypes.add(l.CbTypes.WATER), 
            3 === e.layer && this.body.cbTypes.add(l.CbTypes.SAW), this.body.align();
            var g = 0, m = 0;
            if (this.body && (g = -this.body.position.x + i, m = -this.body.position.y + s), 
            0 === a.RacesData.map.settings.theme && (this.bgShape = new p.WaterShape(t, g, m, !0)), 
            this.graphic = new p.WaterShape(t, g, m), this.body) {
                if (0 !== e.rotation) {
                    var v = n.get(i, s);
                    this.body.rotate(v, r.default.TO_RAD * e.rotation), v.dispose();
                }
                this.graphic && (this.graphic.x = this.body.position.x, this.graphic.y = this.body.position.y, 
                this.graphic instanceof a.LandscapeShape ? this.graphic.rotation = r.default.TO_DEG * this.body.rotation : this.graphic.rotation = this.body.rotation), 
                this.body.space = d.MaxGameCore.instance.getSpace();
                for (var b = 0; b < this.body.shapes.length; b++) {
                    var x = this.body.shapes.at(b);
                    x.fluidProperties.viscosity = t.params.viscosity, x.fluidProperties.density = t.params.density, 
                    x.fluidEnabled = !0;
                }
            }
        }, e.prototype.release = function() {
            this.bgShape && this.bgShape.dispose(), this.bgShape = null, t.prototype.release.call(this);
        }, e.prototype.update = function(t) {
            void 0 === t && (t = 0), this.active && this.graphic.update(t);
        }, e.prototype.activate = function(t) {
            void 0 === t && (t = !0), this.active = t;
        }, e.prototype.isActive = function() {
            return !1;
        }, e;
    }(a.GameObject);
    e.WaterObject = f;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(0), o = function(t) {
        function e(e, i, s, o) {
            void 0 === o && (o = !1);
            var a = t.call(this, n.GraphicUtil.game) || this;
            return a.WAVE_SPEED = 50, a.waveX = 0, a.isBg = o, a.x = e.params.x - i, 
            a.y = e.params.y - s, a.vertices = e.params.vertices, a.dx = i, a.dy = s, 
            a.draw(), a;
        }
        return s(e, t), e.prototype.draw = function() {
            var t = 0, e = this;
            e.clear();
            var i = 0;
            e.lineStyle(2, 12575231), e.beginFill(34815, .4);
            var s = this.vertices[0], n;
            e.moveTo(s.x + this.dx, s.y + this.dy + 0);
            var o = this.vertices[1].x - this.vertices[0].x, a = this.vertices[0].x, r = this.vertices[0].y, h = 16, l = 4, c = o / 16 >> 0, u = o / c;
            for (n = 0; n < c; n++) {
                var d = (n + 1) * u;
                e.lineTo(a + d + this.dx, r + 4 * Math.sin(.05 * (this.waveX + d)) + this.dy);
            }
            for (c = this.vertices.length, n = 2; n < c; n++) s = this.vertices[n], 
            e.lineTo(s.x + this.dx, s.y + this.dy);
            e.endFill();
        }, e.prototype.update2 = function(t) {
            this.waveX += t * this.WAVE_SPEED, this.draw();
        }, e.prototype.dispose = function() {
            this.vertices = null;
        }, e;
    }(Phaser.Graphics);
    e.WaterShape = o;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.phys.BodyType, o = i(0), a = i(1), r = i(7), h = i(5), l = i(11), c = function(t) {
        function e() {
            return t.call(this) || this;
        }
        return s(e, t), e.prototype.create = function(e) {
            void 0 === e && (e = null), this.safeId = e.params.safeId, this.type = a.ObjectTypes.OBJECT, 
            t.prototype.create.call(this, e);
            var i = e.params;
            this.body = o.NapeUtil.createCircleBody(n.STATIC, r.Filters.SENSOR, !0, 32, i.x, i.y, 0, l.CbTypes.BOOST), 
            this.clip = h.GraphicUtil.game.add.sprite(0, 0, h.GraphicUtil.currentAtlass, "boost_anim0000"), 
            this.clip.animations.add("boost_anim", Phaser.Animation.generateFrameNames("boost_anim", 0, 9, "", 4)), 
            this.clip.anchor.set(.5, .5), this.clip.animations.getAnimation("boost_anim").play(30, !0), 
            this.graphic = this.clip, this.graphic.x = i.x, this.graphic.y = i.y, 
            this.body.userData.collideCallback = this.processCollide, this.body.userData.collideCallbackContext = this, 
            this.body.userData.time = i.time, this.body.userData.force = i.force, 
            this.collided = !1;
        }, e.prototype.processCollide = function(t) {
            return !t.collided && (t.collided = !0, t.body.space = null, t.graphic.visible = !1, 
            !0);
        }, e.prototype.restart = function() {
            this.collided = !1, this.graphic.visible = !0, this.body.space = o.NapePhysics.space;
        }, e.prototype.review = function() {
            this.restart();
        }, e.prototype.release = function() {
            t.prototype.release.call(this);
        }, e.prototype.update = function(t) {
            void 0 === t && (t = 0), this.collided;
        }, e;
    }(o.GameObject);
    e.BoostObject = c;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.phys.BodyType, o = i(0), a = i(1), r = i(7), h = i(11), l = i(9), c = i(10), u = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.type = a.ObjectTypes.LANDSCAPE, e;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null), this.body = o.NapeUtil.createRectBody(n.STATIC, r.Filters.SENSOR, !0, t.params, h.CbTypes.ZONE_FINISH, l.Materials.DEFAULT);
            var e = o.GraphicUtil.createGround(0, 0, [ new c.Point(-.5 * t.params.width, -.5 * t.params.height), new c.Point(.5 * t.params.width, -.5 * t.params.height), new c.Point(.5 * t.params.width, .5 * t.params.height), new c.Point(-.5 * t.params.width, .5 * t.params.height) ], !1, !0, 0, 100);
            e.x = t.params.x, e.y = t.params.y, this.graphic = e, o.RacesData.data.finishX = t.params.x;
        }, e;
    }(o.GameObject);
    e.FinishObject = u;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.constraint.MotorJoint, o = nape.constraint.PivotJoint, a = nape.geom.Vec2, r = i(0), h = i(1), l = i(4), c = i(11), u = i(5), d = i(6), p = i(3), f = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.isDynamic = !1, e;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null), this.type = h.ObjectTypes.OBJECT, this.time = t.params.time, 
            this.space = l.MaxGameCore.instance.getSpace(), this.id = t.params.id, 
            this.safeId = t.params.safeId;
            var e = a.get(t.params.x, t.params.y);
            this.x = t.params.x, this.y = t.params.y;
            for (var i = r.NapeUtil.bodiesUnderPoint(this.space, e), s; !i.empty() && (s = i.pop(), 
            !s.isDynamic()); ) s = null;
            if (s) {
                i = r.NapeUtil.bodiesUnderPoint(this.space, e);
                for (var f = void 0; !i.empty() && ((f = i.pop()) === s || f.cbTypes.has(c.CbTypes.TOGGLE)); ) f = null;
                f || (f = this.space.world), f.isStatic() || (this.isDynamic = !0);
                var y = void 0;
                f.userData.isWheel && (y = f, f = s, s = y), s.allowRotation = !1;
                var g = s.worldPointToLocal(e), m = f.worldPointToLocal(e);
                this.pivot = new o(f, s, m, g), this.pivot.ignore = !0, this.pivot.space = this.space, 
                this.motor = new n(f, s, t.params.rate * d.default.TO_RAD), this.motor.active = !1, 
                this.motor.userData.id = this.id, this.motor.space = this.space, 
                g.dispose(), m.dispose(), t.params.graphic > 0 && (this.graphic = u.GraphicUtil.createImageWithObj(t.params, p.AssetsStorage.instance.getByKey("Motor" + (t.params.graphic - 1).toString())), 
                this.graphicRot = 0);
            }
            this.motor, this.snd = !0 === t.params.snd, e.dispose();
        }, e.prototype.activate = function(t) {
            void 0 === t && (t = !0), this.active || this.motor && (this.motor.body2.allowRotation = !0, 
            this.motor.active = t, this.timer = this.time, this.active = !0);
        }, e.prototype.restart = function() {
            this.motor && (this.motor.space = null, this.motor.space = this.space, 
            this.pivot.space = null, this.pivot.space = this.space, this.motor.active = !1, 
            this.motor.body2.allowRotation = !1), this.active = !1;
        }, e.prototype.release = function() {
            this.pivot && (this.pivot.body1 = null, this.pivot.body2 = null, this.pivot.space = null, 
            this.motor.body1 = null, this.motor.body2 = null, this.motor.space = null), 
            this.space = null, t.prototype.release.call(this);
        }, e.prototype.update = function(t) {
            void 0 === t && (t = 0);
            var e = this.motor.body2;
            if (this.active && this.timer > 0 && (this.graphic && (this.graphicRot += t * this.motor.rate, 
            this.graphic.rotation = this.graphicRot % (2 * Math.PI)), this.timer -= t, 
            this.timer <= 0 && (this.motor.active = !1, e.angularVel = 0, e.allowRotation = !1)), 
            this.graphic && this.isDynamic) {
                var i = e.localPointToWorld(this.pivot.anchor2, !1);
                this.graphic.x = i.x, this.graphic.y = i.y, i.dispose();
            }
        }, e.prototype.review = function() {
            this.restart();
        }, e.prototype.isActive = function() {
            return !0;
        }, e;
    }(r.GameObject);
    e.MotorObject = f;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.geom.Vec2, o = nape.phys.Body, a = nape.phys.BodyType, r = nape.shape.Circle, h = i(0), l = i(4), c = i(9), u = i(7), d = i(6), p = function(t) {
        function e() {
            var e = null !== t && t.apply(this, arguments) || this;
            return e.cpId = -1, e.accelDist = 0, e.accel = 0, e.breaked = !1, e.dir = 1, 
            e.prevDir = 1, e;
        }
        return s(e, t), e.prototype.switchOn = function(t) {
            this.active && (this.stopOnPoint || this.stopOnEnd) || (this.dir += t, 
            this.active = 0 !== this.dir, this.active ? this.checkChangePointDir() : (this.body.velocity.x = 0, 
            this.body.velocity.y = 0, this.updateBodyGraphic()));
        }, e.prototype.switchOff = function(t) {
            if (this.stopOnEnd || this.stopOnPoint) {
                if (0 !== this.dir) return;
                this.dir += t, this.active = 0 !== this.dir, this.active ? this.checkChangePointDir() : (this.body.velocity.x = 0, 
                this.body.velocity.y = 0, this.updateBodyGraphic());
            } else this.dir -= t, this.active = 0 !== this.dir, this.active ? this.checkChangePointDir() : (this.body.velocity.x = 0, 
            this.body.velocity.y = 0, this.updateBodyGraphic());
        }, e.prototype.checkChangePointDir = function() {
            this.dir * this.prevDir < 0 && (this.pointDir *= -1, this.velocity.muleq(-1), 
            this.timeToPoint = this.timeToPointTotal - this.timeToPoint), this.prevDir = this.dir;
        }, e.prototype.release = function() {
            this.velocity.dispose(), this.velocity = null, this.body = null, t.prototype.release.call(this);
        }, e.prototype.restart = function() {
            this.startTime = this.baseStartTime, this.active = this.baseActive, 
            this.angleSpeed = 0, this.baseActive ? this.dir = 1 : this.dir = 0, 
            this.pointId = 0, this.pointDir = 1, this.body.userData.graphic && (this.body.userData.graphic.visible = !0), 
            this.body.space = this.space;
            for (var t = 0, e = !1, i = 0; i < this.points.length; i++) if (i > 0) {
                var s = this.points[i].sub(this.points[i - 1]), n = s.length;
                if (t += n, !e && t >= this.position) {
                    this.pointId = i - 1;
                    var o = 1 - (t - this.position) / n;
                    this.body.position.x = this.points[i - 1].x + o * (this.points[i].x - this.points[i - 1].x), 
                    this.body.position.y = this.points[i - 1].y + o * (this.points[i].y - this.points[i - 1].y), 
                    this.calcVel(), e = !0;
                }
                s.dispose();
            }
            this.breaked = !1, this.body.type = a.KINEMATIC, this.body.allowRotation = !1, 
            this.updateBodyGraphic();
        }, e.prototype.create = function(t) {
            void 0 === t && (t = null), this.space = l.MaxGameCore.instance.getSpace(), 
            this.id = t.params.id, this.safeId = t.params.safeId;
            var e = null;
            if (t.params.body) this.body = new o(a.KINEMATIC, n.weak()), this.body.shapes.add(new r(16, null, c.Materials.DEFAULT, u.Filters.NOTHING)), 
            this.body.space = this.space; else {
                for (var i = n.get(t.params.x, t.params.y), s = h.NapeUtil.bodiesUnderPoint(this.space, i); !s.empty() && (e = s.pop(), 
                !e.isDynamic()); ) e = null;
                e && (this.body = e, e.type = a.KINEMATIC, h.NapeUtil.stopBody(e)), 
                i.dispose();
            }
            this.speed = this.baseSpeed = t.params.speed, this.accelDist = null === t.params.accelDist ? 0 : t.params.accelDist, 
            this.accelDist > 0 && (this.minSpeed = .05 * this.baseSpeed, this.accel = (this.baseSpeed * this.baseSpeed - this.minSpeed * this.minSpeed) / (2 * this.accelDist)), 
            this.cycle = 1 === t.params.cycle, this.active = this.baseActive = 1 === t.params.active, 
            this.startTime = this.baseStartTime = t.params.startTime, this.sideWait = t.params.sideWait ? t.params.sideWait : 0, 
            this.sideAngle = t.params.sideAngle ? t.params.sideAngle * d.default.TO_RAD : 0, 
            this.cpId = t.params.cpId, this.body.userData.correct = !0, this.space = this.body.space, 
            this.baseRot = this.body.rotation, this.stopOnEnd = !0 === t.params.stopOnEnd, 
            this.stopOnPoint = !0 === t.params.stopOnPoint, this.baseActive ? this.dir = 1 : this.dir = 0, 
            this.pointId = 0, this.pointDir = 1;
            var p = t.params.vertices;
            this.points = new Array(p.length), this.position = t.params.position, 
            this.velocity = n.get();
            for (var f = 0, y = !1, g = 0; g < this.points.length; g++) if (this.points[g] = n.get(t.params.x + p[g].x, t.params.y + p[g].y), 
            g > 0) {
                var m = this.points[g].sub(this.points[g - 1]), v = m.length;
                if (f += v, !y && f >= this.position) {
                    this.pointId = g - 1;
                    var b = 1 - (f - this.position) / v;
                    this.body.position.x = this.points[g - 1].x + b * (this.points[g].x - this.points[g - 1].x), 
                    this.body.position.y = this.points[g - 1].y + b * (this.points[g].y - this.points[g - 1].y), 
                    this.calcVel(), y = !0;
                }
                m.dispose();
            }
            this.totalLength = f, this.body.userData.handler = this, this.body.userData.hasMover = !0;
        }, e.prototype.calcVel = function() {
            var t = this.body.position, e = this.getNextPoint(), i = e.sub(t, !0), s = i.angle;
            this.velocity.x = Math.cos(s) * this.speed, this.velocity.y = Math.sin(s) * this.speed;
            var n = i.length;
            this.timeToPointTotal = this.timeToPoint = n / this.speed;
        }, e.prototype.calcAccelVel = function(t) {
            var e = 0, i;
            if (this.pointDir > 0) {
                for (i = 1; i <= this.pointId; i++) e += n.distance(this.points[i - 1], this.points[i]);
                e += n.distance(this.points[this.pointId], this.body.position);
            } else {
                for (i = this.points.length - 2; i >= this.pointId; i--) e += n.distance(this.points[i + 1], this.points[i]);
                e += n.distance(this.points[this.pointId], this.body.position), 
                e = this.totalLength - e;
            }
            e < this.accelDist ? this.speed = this.minSpeed + e / this.accelDist * (this.baseSpeed - this.minSpeed) : e > this.totalLength - this.accelDist ? this.speed = this.minSpeed + (this.totalLength - e) / this.accelDist * (this.baseSpeed - this.minSpeed) : this.speed = this.baseSpeed;
            var s = this.body.position, o = this.getNextPoint(), a = o.sub(s, !0), r = a.angle;
            this.velocity.x = Math.cos(r) * this.speed, this.velocity.y = Math.sin(r) * this.speed;
            var h = a.length;
            this.timeToPointTotal = this.timeToPoint = h / this.speed;
        }, e.prototype.getNextPoint = function() {
            return this.pointDir > 0 ? this.pointId >= this.points.length - 1 ? this.points[0] : this.points[this.pointId + 1] : this.pointId <= 0 ? this.points[this.points.length - 1] : this.points[this.pointId - 1];
        }, e.prototype.update = function(t) {
            void 0 === t && (t = 0), this.breaked || (this.active ? (!0 === this.body.userData.skipMove ? this.body.velocity.x = this.body.velocity.y = 0 : this.startTime > 0 ? (this.body.velocity.x = this.body.velocity.y = 0, 
            this.startTime -= t, this.startTime <= 0 ? 0 !== this.sideAngle && 0 !== this.angleSpeed && (this.angleSpeed = 0, 
            this.body.rotation = this.sideTarget) : 0 !== this.sideAngle && 0 !== this.angleSpeed && (this.body.rotation += this.angleSpeed * t)) : (this.timeToPoint > 0 ? this.accelDist > 0 && this.calcAccelVel(t) : (this.pointId += this.pointDir, 
            0 === this.pointId || this.pointId === this.points.length - 1 ? (this.sideWait > 0 && (this.startTime = this.sideWait, 
            0 !== this.sideAngle && (0 === this.pointId ? (this.sideTarget = this.baseRot, 
            this.angleSpeed = -this.sideAngle / this.sideWait) : (this.sideTarget = this.baseRot + this.sideAngle, 
            this.angleSpeed = this.sideAngle / this.sideWait))), this.cycle || (this.pointDir *= -1), 
            this.stopOnEnd && (this.active = !1, this.dir = 0, null !== this.body && this.body.position.set(this.points[this.pointId]))) : (this.pointId < 0 || this.pointId > this.points.length - 1) && (this.pointDir > 0 ? this.pointId = 0 : this.pointId = this.points.length - 1), 
            this.accelDist > 0 ? this.calcAccelVel(t) : this.calcVel(), this.stopOnPoint && (this.active = !1)), 
            this.active ? (this.body.velocity.x = this.velocity.x, this.body.velocity.y = this.velocity.y) : (this.body.velocity.x = 0, 
            this.body.velocity.y = 0), this.timeToPoint -= t), this.updateBodyGraphic()) : (this.body.allowMovement = !1, 
            this.body.velocity.x = 0, this.body.velocity.y = 0));
        }, e.prototype.updateBodyGraphic = function() {
            var t = this.body.userData.graphic;
            t ? (t.x = this.body.position.x, t.y = this.body.position.y, t.rotation = this.body.rotation) : (t = this.body.userData.graphicEx) && (t.x = this.body.position.x, 
            t.y = this.body.position.y, t.rotation = this.body.rotation);
        }, e.prototype.review = function() {
            this.restart();
        }, e.prototype.activate = function(t) {
            void 0 === t && (t = !0), t ? this.switchOn(1) : this.switchOff(1);
        }, e.prototype.isActive = function() {
            return !0;
        }, e;
    }(h.GameObject);
    e.MoverPatherObject = p;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.constraint.PivotJoint, o = nape.geom.Vec2, a = i(0), r = i(4), h = i(5), l = i(3), c = function(t) {
        function e() {
            return t.call(this) || this;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null), this.space = r.MaxGameCore.instance.getSpace();
            var e = t.params;
            this.id = e.id, this.safeId = e.safeId;
            for (var i = o.get(e.x, e.y), s = a.NapeUtil.bodiesUnderPoint(this.space, i), c = null, u = null, d = !0; !s.empty(); ) {
                var p = s.pop();
                if (p.isDynamic()) {
                    if (null === c) c = p; else if (!0 !== c.userData.isPT && !0 === p.userData.isPT) u = c, 
                    c = p; else if (null === u) {
                        if (u = p, !0 === u.userData.isPT) break;
                    } else if (!0 !== u.userData.isPT && !0 === p.userData.isPT) {
                        u = p;
                        break;
                    }
                } else null === u && (u = p);
            }
            if (c) {
                null === u && (u = this.space.world);
                var f = c.worldPointToLocal(i), y = u.worldPointToLocal(i);
                this.pivot = new n(c, u, f, y), this.pivot.ignore = !0, this.pivot.space = this.space, 
                f.dispose(), y.dispose();
                var g = null === e.graphic ? 0 : e.graphic;
                if (g > 0) {
                    var m = l.AssetsStorage.instance, v = "Pivot" + (g - 1).toString();
                    this.graphic = h.GraphicUtil.createImageWithObj(e, m.getByKey(v)), 
                    this.graphic && (this.isDynamic = !(c.isStatic() || u.isStatic()), 
                    this.body2 = u);
                }
            }
            i.dispose();
        }, e.prototype.activate = function(t) {
            void 0 === t && (t = !0), this.active || (this.pivot.active = !1, this.active = !0);
        }, e.prototype.restart = function() {
            this.pivot && (this.pivot.space = null, this.pivot.space = this.space, 
            !0 !== this.pivot.userData.skipActive && (this.pivot.active = !0)), 
            this.active = !1;
        }, e.prototype.release = function() {
            this.pivot && (this.pivot.body1 = null, this.pivot.body2 = null, this.pivot.space = null), 
            this.body2 = null, this.space = null, t.prototype.release.call(this);
        }, e.prototype.review = function() {
            this.restart();
        }, e.prototype.isActive = function() {
            return !0;
        }, e.prototype.update = function(t) {
            if (void 0 === t && (t = 0), this.isDynamic) {
                var e = this.body2.localPointToWorld(this.pivot.anchor2, !1);
                this.graphic.x = e.x, this.graphic.y = e.y, e.dispose();
            }
        }, e;
    }(a.GameObject);
    e.PivotObject = c;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(54), o = i(4), a = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.INIT_TIME = 1, e.REMOVE_TIME = 1, e.initTimer = 0, e;
        }
        return s(e, t), e.prototype.create = function(e) {
            void 0 === e && (e = null), t.prototype.create.call(this, e), this.space = o.MaxGameCore.instance.getSpace(), 
            this.initTimer = this.INIT_TIME;
        }, e.prototype.update = function(t) {
            void 0 === t && (t = 0), this.active ? this.timer > 0 && (this.timer -= t, 
            this.timer <= 0 ? (this.body.space = null, this.graphic.visible = !1) : this.timer < .5 * this.REMOVE_TIME && (this.graphic.alpha = this.timer / (.5 * this.REMOVE_TIME))) : this.initTimer > 0 ? this.initTimer -= t : this.body.velocity.length > 100 && (this.active = !0, 
            this.timer = this.REMOVE_TIME);
        }, e.prototype.activate = function(e) {
            void 0 === e && (e = !0), this.active || t.prototype.activate.call(this, e);
        }, e.prototype.restart = function() {
            this.initTimer = this.INIT_TIME, this.active = !1, this.graphic.alpha = 1, 
            this.graphic.visible = !0, this.body.space = this.space, t.prototype.restart.call(this);
        }, e.prototype.release = function() {
            this.space = null, t.prototype.release.call(this);
        }, e;
    }(n.DynamicBodyObject);
    e.RemovedBodyObjects = a;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.phys.BodyType, o = i(0), a = i(1), r = i(7), h = i(5), l = i(11), c = i(9), u = i(8), d = i(25), p = function(t) {
        function e() {
            return t.call(this) || this;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null), this.type = a.ObjectTypes.OBJECT, this.body = o.NapeUtil.createRectBody(n.STATIC, r.Filters.SENSOR, !0, t.params, l.CbTypes.SAFE_POINT, c.Materials.DEFAULT), 
            this.body.userData.id = t.params.id, this.body.userData.collideCallback = this.processCollide, 
            this.body.userData.collideCallbackContext = this, this.graphic = h.GraphicUtil.createMovieClip(t.params, "SafePointAnim");
        }, e.prototype.processCollide = function(t) {
            t.active || (t.active = !0, u.default.getInstance().play(d.default.SavePoint), 
            t.graphic.animations.getAnimation("SafePointAnim").play(30, !1));
        }, e.prototype.restart = function() {
            this.active = !1;
            var t = this.graphic.animations.getAnimation("SafePointAnim");
            t.play(30, !1, !1), t.frame = 0, t.restart(), t.stop();
        }, e;
    }(o.GameObject);
    e.SafePointObject = p;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.phys.BodyType, o = i(0), a = i(1), r = i(7), h = i(6), l = i(5), c = i(11), u = i(9), d = i(3), p = function(t) {
        function e() {
            return t.call(this) || this;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null), this.type = a.ObjectTypes.OBJECT;
            var e = d.AssetsStorage.instance, i = t.className, s = e.getByKey(i + "_data"), p = t.params, f = p.x, y = p.y, g = t.params.rotation * h.default.TO_RAD, m = r.Filters.GROUND;
            this.body = o.NapeUtil.createRectBodyWH(n.STATIC, m, !1, s.w, s.h, f, y, g, c.CbTypes.SPIKES, u.Materials.DEFAULT), 
            this.graphic = l.GraphicUtil.createImageWithObj(p, e.getByKey(i));
        }, e;
    }(o.GameObject);
    e.SpikesObject = p;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.geom.Ray, o = nape.geom.Vec2, a = nape.phys.BodyType, r = i(0), h = i(1), l = i(5), c = i(7), u = i(4), d = i(6), p = i(9), f = i(38), y = i(3), g = i(8), m = i(2), v = function(t) {
        function e() {
            return t.call(this) || this;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null), this.id = t.params.id, this.safeId = t.params.safeId, 
            this.type = h.ObjectTypes.OBJECT;
            var e = y.AssetsStorage.instance, i = t.className, s = e.getByKey(i + "_data"), f = t.params, g = f.x, m = f.y;
            this.x = g, this.y = m, this.graphic = l.GraphicUtil.createImageWithObj(f, e.getByKey(i)), 
            t.params.physic && (this.body = r.NapeUtil.createRectBodyWH(a.DYNAMIC, c.Filters.WITH_EARTH_ONLY, !1, s.w, s.h, g, m, d.default.TO_RAD * f.rotation, null, p.Materials.DEFAULT), 
            this.body.userData.handler = this, this.body.userData.graphicEx = this.graphic, 
            r.NapeUtil.setupStartPos(this.body)), this.space = u.MaxGameCore.instance.getSpace(), 
            f.impulse > 0 ? (this.impulse = f.impulse, this.count = f.count, this.angle = 2 * Math.PI / this.count, 
            this.ray = new n(o.weak(g, m), o.weak(1, 0)), this.radius = f.radius, 
            this.ray.maxDistance = this.radius) : this.impulse = 0, this.stones = !0 === t.params.stones;
        }, e.prototype.processCollide = function() {
            if (this.body && (this.body.space = null), this.impulse > 0) for (var t = 0; t < this.count; t++) {
                var e = t * this.angle;
                this.ray.direction.angle = e;
                var i = this.space.rayCast(this.ray);
                if (i) {
                    var s = i.shape.body;
                    if (s.isDynamic()) {
                        var n = o.fromPolar(this.impulse * (this.radius - i.distance) / this.radius, e), a = this.ray.at(i.distance);
                        s.applyImpulse(n, a), a.dispose(), n.dispose();
                    }
                    i.dispose();
                }
            }
            if (this.active = !0, r.RaceCamera.inCamera(this.x, this.y, 256)) {
                f.CarExplodeObject.get().activate(this.x, this.y, this.hideGraphic, null, this), 
                r.RacesData.data.camera.shake(), g.default.getInstance().play(m.Sounds.Explode1), 
                this.stones && g.default.getInstance().play(m.Sounds.Stones);
            } else this.graphic.visible = !1;
        }, e.prototype.hideGraphic = function(t) {
            t.graphic.visible = !1;
        }, e.prototype.applyDamage = function(t, e) {
            return void 0 === e && (e = null), this.processCollide(), !0;
        }, e.prototype.release = function() {
            this.space = null, t.prototype.release.call(this);
        }, e.prototype.restart = function() {
            this.body && (r.NapeUtil.stopBody(this.body), r.NapeUtil.resetStartPos(this.body), 
            this.body.space = this.space), this.active = !1, this.graphic.visible = !0, 
            this.dead = !1;
        }, e.prototype.activate = function(t) {
            void 0 === t && (t = !0), this.active || t && this.processCollide();
        }, e.prototype.review = function() {
            this.restart();
        }, e.prototype.isActive = function() {
            return !0;
        }, e;
    }(r.GameObject);
    e.TntObject = v;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.phys.BodyType, o = i(0), a = i(4), r = i(7), h = i(11), l = i(9), c = i(8), u = i(2), d = function(t) {
        function e() {
            var e = null !== t && t.apply(this, arguments) || this;
            return e.id_off = -1, e.sensCount = 0, e.sndId = -1, e;
        }
        return s(e, t), e.prototype.restart = function() {
            this.active = !1, this.body.space = this.space, this.sensCount = 0;
        }, e.prototype.dispose = function() {
            this.body.userData.collideCallback = null, this.body.userData.collideCallbackContext = null, 
            this.body.space = null, this.body = null, this.space = null;
        }, e.prototype.create = function(t) {
            void 0 === t && (t = null), this.space = a.MaxGameCore.instance.getSpace(), 
            this.safeId = t.params.safeId, this.id = t.params.id, t.params.id_off && (this.id_off = t.params.id_off), 
            this.body = o.NapeUtil.createRectBody(n.STATIC, r.Filters.TOGGLE, !0, t.params, h.CbTypes.TOGGLE, l.Materials.DEFAULT), 
            !0 === t.params.off ? (this.deactivated = !0, this.body.cbTypes.add(h.CbTypes.TOGGLE_OFF)) : this.deactivated = !1, 
            !0 === t.params.bot && (this.body.userData.bot = !0), this.body.userData.collideCallback = this.activate, 
            this.body.userData.collideCallbackContext = this, this.sndId = t.params.sndId;
        }, e.prototype.activate = function(t, e, i) {
            e || (i.id >= 0 && t && (a.MaxGameCore.instance.activate(i.id, !0), 
            i.deactivated || (i.body.space = null), i.sensCount++), i.id_off >= 0 && t && (a.MaxGameCore.instance.activate(i.id_off, !1), 
            i.deactivated || (i.body.space = null))), t || --i.sensCount <= 0 && a.MaxGameCore.instance.activate(i.id, t), 
            t && (i.active || i.sndId >= 0 && c.default.getInstance().play(1 === i.sndId ? u.Sounds.Wendy : u.Sounds.FlySound()), 
            i.active = !0);
        }, e.prototype.review = function() {
            this.restart();
        }, e;
    }(o.GameObject);
    e.ToggleObject = d;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(0), o = i(12), a = function(t) {
        function e() {
            return t.call(this) || this;
        }
        return s(e, t), e.prototype.create = function(t) {
            void 0 === t && (t = null), this.id = t.params.id;
            var i = t.params.width, s = t.params.height, n = i / s, a = o.default.GAME_W / o.default.GAME_H;
            this.x = t.params.x, this.y = t.params.y, n === a ? (this.scale = o.default.GAME_W / i, 
            this.move = e.STATIC) : n > a ? (this.move = e.HOR, this.scale = o.default.GAME_H / s, 
            this.minMove = this.x - .5 * i + .5 * this.scale * i, this.maxMove = this.x + .5 * i - .5 * this.scale * i) : (this.move = e.VER, 
            this.scale = o.default.GAME_W / i, this.minMove = this.y - .5 * s + .5 * this.scale * s, 
            this.maxMove = this.y + .5 * s - .5 * this.scale * s);
        }, e.prototype.activate = function(t) {
            void 0 === t && (t = !0), t ? (e.focusedOnPoint = !1, e.current = this) : this.deactivate();
        }, e.prototype.deactivate = function() {
            e.current === this && (e.current = null);
        }, e.prototype.dispose = function() {
            e.current = null;
        }, e.prototype.restart = function() {
            e.current = null;
        }, e.prototype.isActive = function() {
            return !0;
        }, e.STATIC = 0, e.HOR = 1, e.VER = 2, e.focusedOnPoint = !1, e;
    }(n.GameObject);
    e.CameraZone = a;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.phys.BodyType, o = i(0), a = i(7), r = i(9), h = function(t) {
        function e() {
            return t.call(this) || this;
        }
        return s(e, t), e.prototype.create = function(i) {
            void 0 === i && (i = null), t.prototype.create.call(this, i);
            var s, h = i.className;
            this.body = o.NapeUtil.createRectBody(n.STATIC, a.Filters.SENSOR, !0, i.params, void 0, r.Materials.DEFAULT), 
            e.addCarsToUserData(this.body, i.params), "TiltZone" === h ? (this.body.userData.backChance = i.params.backChance, 
            this.body.userData.frontChance = i.params.frontChance) : "BrakeZone" === h && (this.body.userData.chance = i.params.chance);
        }, e.addCarsToUserData = function(t, e) {
            var i = e.cars;
            if (null != i && i.length > 0) {
                var s = i.split(",");
                t.userData.cars = {};
                for (var n = 0; n < s.length; n++) t.userData.cars[s[n]] = !0;
            }
        }, e;
    }(o.GameObject);
    e.WaypointObject = h;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = nape.callbacks.CbEvent, o = nape.callbacks.CbType, a = nape.callbacks.CbTypeList, r = nape.callbacks.InteractionListener, h = nape.callbacks.InteractionType, l = i(0), c = i(8), u = i(2), d = i(44), p = function(t) {
        function e() {
            var e = t.call(this) || this;
            return e.hasListeners = !1, e;
        }
        return s(e, t), e.prototype.start = function() {
            t.prototype.start.call(this), l.RacesData.data = new l.RaceData(), l.NapePhysics.space.gravity.setxy(0, l.RacesData.data.gravityY), 
            this.hasListeners || this.setupListners();
        }, e.prototype.setupListners = function() {
            this.hasListeners = !0;
            var t;
            t = new r(n.ONGOING, h.SENSOR, l.CbTypes.BODY_COLLIDER, l.CbTypes.GEYSER, this.onGeyser), 
            t.space = l.NapePhysics.space, t = new r(n.ONGOING, h.SENSOR, l.CbTypes.DRIVER_PART, l.CbTypes.GEYSER, this.onGeyser), 
            t.space = l.NapePhysics.space, t = new r(n.ONGOING, h.SENSOR, l.CbTypes.WHEEL, l.CbTypes.GEYSER, this.onGeyser), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.SENSOR, l.CbTypes.BODY_COLLIDER, l.CbTypes.BOOST, this.onBoost), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.SENSOR, l.CbTypes.DRIVER_PART, l.CbTypes.BOOST, this.onBoost), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.SENSOR, l.CbTypes.WHEEL, l.CbTypes.BOOST, this.onBoost), 
            t.space = l.NapePhysics.space;
            var i = new a();
            i.add(l.CbTypes.WHEEL), i.add(l.CbTypes.BODY_COLLIDER), t = new r(n.BEGIN, h.SENSOR, i, l.CbTypes.TOGGLE, e.onToggleSens), 
            t.space = l.NapePhysics.space, t = new r(n.END, h.SENSOR, i, l.CbTypes.TOGGLE_OFF, e.onToggleSens), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.SENSOR, i, l.CbTypes.DESTOYED, this.onDestroyedSens), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.SENSOR, l.CbTypes.DRIVER, l.CbTypes.ZONE_FINISH, this.onFinish), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.SENSOR, l.CbTypes.DRIVER_PART, l.CbTypes.ZONE_FINISH, this.onFinish), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.SENSOR, l.CbTypes.DRIVER, l.CbTypes.SAFE_POINT, this.onCarSafePoint), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.SENSOR, l.CbTypes.DRIVER_PART, l.CbTypes.SAFE_POINT, this.onCarSafePoint), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.COLLISION, i, l.CbTypes.GLASS, this.onCarGlass), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.COLLISION, l.CbTypes.DRIVER, l.CbTypes.GLASS, this.onCarGlass), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.COLLISION, l.CbTypes.DRIVER_PART, l.CbTypes.GLASS, this.onCarGlass), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.COLLISION, l.CbTypes.DRIVER, l.CbTypes.GROUND, this.onDriverGround), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.COLLISION, i, l.CbTypes.SPIKES, this.onCarSpikes), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.COLLISION, l.CbTypes.DRIVER, l.CbTypes.SPIKES, this.onDriverSpikes), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.COLLISION, l.CbTypes.DRIVER_PART, l.CbTypes.SPIKES, this.onDriverSpikes), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.COLLISION, i, l.CbTypes.SAW, this.onCarSaw), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.COLLISION, l.CbTypes.DRIVER, l.CbTypes.SAW, this.onDriverSaw), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.COLLISION, l.CbTypes.DRIVER_PART, l.CbTypes.SAW, this.onDriverSaw), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.COLLISION, l.CbTypes.BARREL, o.ANY_BODY, this.onBarrelHit), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.COLLISION, l.CbTypes.WOOD, o.ANY_BODY, this.onWoodHit), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.FLUID, l.CbTypes.DRIVER, l.CbTypes.WATER, this.onWater), 
            t.space = l.NapePhysics.space, t = new r(n.BEGIN, h.FLUID, l.CbTypes.DRIVER_PART, l.CbTypes.WATER, this.onWater), 
            t.space = l.NapePhysics.space;
        }, e.prototype.onGeyser = function(t) {
            var e = t.int1.castBody.userData, i = t.int2.castBody.userData.handler;
            e.effectVelX = i.velX, e.effectVelY = i.velY;
        }, e.prototype.onWater = function(t) {
            t.int1.castBody.userData.handler.processDriverGround(), t.int1.castBody.userData.handler.explode();
        }, e.prototype.onWoodHit = function(t) {
            if (t.arbiters.at(0).collisionArbiter.normalImpulse().length > 400) {
                var e = t.int1.castBody.position;
                d.RaceCamera.inCamera(e.x, e.y, 0) && c.default.getInstance().play(u.Sounds.Wood);
            }
        }, e.prototype.onBarrelHit = function(t) {
            if (t.arbiters.at(0).collisionArbiter.normalImpulse().length > 400) {
                var e = t.int1.castBody.position;
                d.RaceCamera.inCamera(e.x, e.y, 0) && c.default.getInstance().play(Math.random() > .5 ? u.Sounds.Barrel1 : u.Sounds.Barrel2);
            }
        }, e.prototype.onDriverSaw = function(t) {
            var e = t.int1.castBody.userData.handler;
            e && (e.processDriverSpikes(), e.processDriverGround(), e.explode());
        }, e.prototype.onCarSaw = function(t) {
            t.int1.castBody.userData.handler.processDriverGround(), t.int1.castBody.userData.handler.explode();
        }, e.prototype.onCarSpikes = function(t) {
            t.int1.castBody.userData.handler.processDriverGround(), t.int1.castBody.userData.handler.explode();
        }, e.prototype.onDriverSpikes = function(t) {
            var e = t.int1.castBody.userData.handler;
            e && (e.processDriverGround(), e.processDriverSpikes()), l.NapeUtil.stopBody(t.int1.castBody), 
            t.int1.castBody.allowMovement = t.int1.castBody.allowRotation = !1;
        }, e.prototype.onDriverGround = function(t) {
            t.int1.castBody.userData.handler.processDriverGround(), t.int1.castBody.userData.handler.explode();
        }, e.prototype.onCarSafePoint = function(t) {
            var e = t.int2.castBody, i = t.int1.castBody.userData.handler;
            if (i && !i.dead) {
                i.setReviewPos(e.position.x, e.position.y, e.userData.id);
                var s = t.int2.castBody.userData.collideCallbackContext;
                t.int2.castBody.userData.collideCallback(s);
            }
        }, e.prototype.onCarGlass = function(t) {
            var e = t.int2.castBody.userData.collideCallbackContext;
            t.int2.castBody.userData.collideCallback(t.arbiters.at(0).collisionArbiter.contacts.at(0).position, e);
        }, e.prototype.onFinish = function(t) {
            var e = t.int1.castBody.userData.handler;
            e && e.processFinish(t.int1.castBody.userData.collideCallbackContext);
        }, e.prototype.onDestroyedSens = function(t) {
            var e = t.int2.castBody, i = t.int1.castBody, s = e.userData.collideCallback;
            s(e.userData.collideCallbackContext) && s(i);
        }, e.prototype.onBoost = function(t) {
            var e = t.int2.castBody.userData;
            (0, e.collideCallback)(e.collideCallbackContext) && t.int1.castBody.userData.handler.addBoost(e.time, e.force);
        }, e.onToggleSens = function(t) {
            if (t.event === n.BEGIN) {
                var e = t.int2.castBody;
                if (null === e.space) return;
                var i = null === t.int1.castShape ? t.int1.castBody : t.int1.castShape.body, s = e.userData.collideCallback, o = e.userData.collideCallbackContext;
                s(!0, i.userData.handler.dead, o);
            } else {
                var s = t.int2.castBody.userData.collideCallback;
                if (s) {
                    var o = t.int2.castBody.userData.collideCallbackContext;
                    s(!1, !1, o);
                }
            }
        }, e.proccessZoneSens = function(t, e, i, s) {
            if (s) t.userData[i] = !1; else if (null === e.userData.cars || !0 === e.userData.cars[t.userData.skinId]) {
                var n = e.userData.chance;
                Math.random() < n && (t.userData[i] = !0);
            }
        }, e;
    }(l.NapePhysics);
    e.MaxPhysics = p;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = function() {
        function t(t) {
            this.body = t, this.reset();
        }
        return t.prototype.update = function(t) {
            var e = this.body.userData.effectVelX, i = this.body.userData.effectVelY;
            if (0 !== e || 0 !== i) {
                var s = 2 * t * (e - this.body.velocity.x), n = 2 * t * (i - this.body.velocity.y);
                this.body.velocity.x += s, this.body.velocity.y += n, this.body.userData.effectVelX = 0, 
                this.body.userData.effectVelY = 0;
            }
        }, t.prototype.reset = function() {
            this.body.userData.effectVelX = 0, this.body.userData.effectVelY = 0;
        }, t.prototype.dispose = function() {
            this.body = null;
        }, t;
    }();
    e.BodyEffector = s;
}, function(t, e, i) {
    "use strict";
    e.__esModule = !0;
    var s = nape.geom.Vec2, n = i(8), o = i(2), a = function() {
        function t(t) {
            this.timeLeft = 0, this.force = 0, this.snd = null, this.body = t, this.compound = t.compound;
        }
        return t.prototype.add = function(t, e) {
            var i = this.timeLeft <= 0;
            return i ? (this.force = e, this.timeLeft = t, this.anim.visible = !0) : (this.force = Math.max(this.force, e), 
            this.timeLeft += t), null == this.snd ? this.snd = n.default.getInstance().play(o.Sounds.Boost) : (this.snd.isPlaying && n.default.getInstance().stop(o.Sounds.Boost), 
            n.default.getInstance().play(o.Sounds.Boost)), i;
        }, t.prototype.update = function(t, e) {
            if (this.timeLeft > 0) {
                var i = this.compound.COM(), n = this.body.rotation, o = s.get(t * this.force * Math.cos(n), t * this.force * Math.sin(n));
                if (this.body.applyImpulse(o, i), o.dispose(), i.dispose(), e || (this.body.angularVel *= .8), 
                this.timeLeft -= t, this.timeLeft <= 0) return this.anim.visible = !1, 
                !0;
            }
            return !1;
        }, t.prototype.dispose = function() {
            this.anim = null, this.body = null, this.compound = null;
        }, t.prototype.restart = function() {
            this.anim.visible = !1, this.timeLeft = 0, this.force = 0;
        }, t;
    }();
    e.BoostEffector = a;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(55), o = i(35), a = function(t) {
        function e(e) {
            return t.call(this, e) || this;
        }
        return s(e, t), e.prototype.getDrive = function() {
            var t = 0;
            return o.default.instance.isbtnDown ? (t--, this.brake = !0) : this.brake = !1, 
            o.default.instance.isbtnUp ? (t++, this.accell = !0) : this.accell = !1, 
            t;
        }, e.prototype.getBoost = function() {
            return t.prototype.getBoost.call(this);
        }, e.prototype.getUseItem = function() {
            return this.car.itemId >= 0;
        }, e.prototype.getTilt = function() {
            var t = 0;
            return o.default.instance.isbtnLeft && t--, o.default.instance.isbtnRight && t++, 
            t;
        }, e;
    }(n.CarController);
    e.PlayerController = a;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0;
    var n = i(21), o = i(20), a = i(14), r = function(t) {
        function e(e, i, s) {
            void 0 === s && (s = n.default.Garage);
            var a = t.call(this, e, i, o.default.styleChooseLevel, null, null, s) || this;
            return a.signalSelect = new Phaser.Signal(), a.selected = !1, a.tween = null, 
            a.tween2 = null, a.id = i, a.btn.onInputDown.add(a.onDown, a), a;
        }
        return s(e, t), e.prototype.getSelect = function() {
            return this.selected;
        }, e.prototype.getID = function() {
            return this.id;
        }, e.prototype.setColor = function(t) {
            this.color = t;
        }, e.prototype.setSelect = function(t) {
            this.selected = t, this.color >= 0 ? this.selectTint() : this.selectTween(), 
            this.signalSelect.dispatch(this);
        }, e.prototype.selectTint = function() {
            this.selected ? (this.btn.tint = this.color, this.label.alpha = .7) : (this.label.alpha = 1, 
            this.btn.tint = 16777215);
        }, e.prototype.selectTween = function() {
            this.selected ? (this.tween = this.game.add.tween(this.scale), this.tween.to({
                x: 1.1,
                y: 1.1
            }, 300, Phaser.Easing.Linear.None, !1), this.tween2 = this.game.add.tween(this.scale), 
            this.tween2.to({
                x: 1,
                y: 1
            }, 300, Phaser.Easing.Linear.None, !1), this.tween2.onComplete.add(this.startTween1, this), 
            this.tween.onComplete.add(this.startTween2, this), this.startTween1()) : (this.tween && (this.tween.stop(!1), 
            this.game.tweens.remove(this.tween), this.tween2.stop(!1), this.game.tweens.remove(this.tween2)), 
            this.scale.set(1), this.tween = null, this.tween2 = null);
        }, e.prototype.startTween1 = function() {
            this.tween.start();
        }, e.prototype.startTween2 = function() {
            this.tween2.start();
        }, e.prototype.onDown = function() {
            this.setSelect(!0);
        }, e.prototype.destroy = function(e) {
            this.signalSelect.removeAll(), this.signalSelect = null, t.prototype.destroy.call(this, e);
        }, e;
    }(a.default);
    e.default = r;
}, function(t, e, i) {
    "use strict";
    var s = this && this.__extends || function() {
        var t = Object.setPrototypeOf || {
            __proto__: []
        } instanceof Array && function(t, e) {
            t.__proto__ = e;
        } || function(t, e) {
            for (var i in e) e.hasOwnProperty(i) && (t[i] = e[i]);
        };
        return function(e, i) {
            function s() {
                this.constructor = e;
            }
            t(e, i), e.prototype = null === i ? Object.create(i) : (s.prototype = i.prototype, 
            new s());
        };
    }();
    e.__esModule = !0, i(13), i(10);
    var n = i(17), o = i(2), a = i(8), r = function(t) {
        function e(e, i, s, a, r, h, l, c, u, d) {
            var p = t.call(this, e, i, s, d, h, l) || this;
            return p.anchor.set(.5), p.maxWidth = c || p.width, p.maxHeight = u || p.height, 
            p.label = new n.default(p.game, 0, 2 * o.Constants.GAME_SCALE, a, r, p.maxWidth, p.maxHeight), 
            p.label.anchor.set(.5), p.addChild(p.label), p.onInputUp.add(p.playSound, p), 
            p.game.add.existing(p), p;
        }
        return s(e, t), e.prototype.createTexture = function(t) {
            var e = this.game.make.graphics(0, 0);
            e.beginFill(0, .3).drawRoundedRect(5, 5 * o.Constants.GAME_SCALE, this.maxWidth - 10 * o.Constants.GAME_SCALE, this.maxHeight, 15 * o.Constants.GAME_SCALE).beginFill(t).drawRoundedRect(0, 0, this.maxWidth, this.maxHeight, 15 * o.Constants.GAME_SCALE).lineStyle(3, 16777215).drawRoundedRect(0, 0, this.maxWidth - 2, this.maxHeight - 2, 15 * o.Constants.GAME_SCALE).endFill(), 
            this.texture = e.generateTexture(), e.destroy(!0);
        }, e.prototype.setText = function(t) {
            this.label.setText(t);
        }, e.prototype.updateScaling = function(t) {
            this.scale.set(t), this.label.setMaxSize(.9 * this.width, .98 * this.height), 
            this.label.setText(this.label.text);
        }, e.prototype.destroy = function(e) {
            this.label.destroy(e), this.id = null, this.label = null, t.prototype.destroy.call(this, e);
        }, e.prototype.playSound = function() {
            a.default.getInstance().play(o.Sounds.Click);
        }, e;
    }(Phaser.Button);
    e.default = r;
} ]);