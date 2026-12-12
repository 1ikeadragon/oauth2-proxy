package org.example.session;

import com.google.common.base.Ticker;
import com.google.common.cache.CacheBuilder;
import com.google.common.cache.CacheLoader;
import com.google.common.cache.LoadingCache;
import java.util.concurrent.TimeUnit;
import java.util.function.Function;

public final class MembershipDirectory {
    private final LoadingCache<String, Boolean> membership;

    public MembershipDirectory(Ticker ticker, Function<String, Boolean> directory) {
        membership = CacheBuilder.newBuilder()
            .ticker(ticker)
            .expireAfterAccess(30, TimeUnit.SECONDS)
            .build(new CacheLoader<String, Boolean>() {
                public Boolean load(String user) { return directory.apply(user); }
            });
    }

    public boolean mayAccess(String user) { return membership.getUnchecked(user); }

    public static void main(String[] args) {
        var directory = new MembershipDirectory(Ticker.systemTicker(), user -> user.equals("member"));
        System.out.println(directory.mayAccess(args.length == 0 ? "member" : args[0]));
    }
}
