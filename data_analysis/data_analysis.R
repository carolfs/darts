library(rstanarm)
library(brms)
library(dplyr)
options(mc.cores = parallel::detectCores())

expdata <- read.csv("expdata.csv", stringsAsFactors=TRUE)

# Participant exclusion code (excluding those who didn't perform significantly
# better than chance in the lightning matches within the same league)

# participants_to_exclude <- expdata %>%
#   filter(within_league == 1, trial_type == "test") %>%
#   group_by(participant) %>%
#   summarise(chose_best_sum = sum(chose_best, na.rm = TRUE), .groups = "drop") %>%
#   filter(chose_best_sum <= 11) %>%
#   pull(participant)
# 
# expdata <- expdata %>%
#   filter(!participant %in% participants_to_exclude)

# Change contrast
contrasts(expdata$condition) <- contr.sum
contrasts(expdata$options) <- contr.sum

# Data from the transfer test (lightning matches)
test_data <- expdata[expdata$trial_type == "test",]

# Model 1
m1 <- stan_glmer(
  chose_best ~ options * condition + (1 + options | participant),
  data = test_data, family = binomial(link = "logit"), prior = normal(0, 2.5, autoscale = FALSE),
  iter = 16000, chains = 4, refresh=10, adapt_delta=0.99)
saveRDS(m1, "m1.dat")

# Model 2 (response time for participants in the leagues group)

# Mark within-league trials (exploratory)
test_data$within_league <- as.integer(test_data$league_distance == 0)

m2 <- brm(log(response_time) ~ 1 + rank_dif + league_distance + within_league +
            (1 + rank_dif + league_distance + within_league | participant),
          test_data[test_data$condition == "leagues",],
          family=exgaussian(),
          prior = set_prior("normal(0, 2.5)", class = "b"),
          control=list(max_treedepth = 12), iter=16000, refresh=10, chains=4)
saveRDS(m2, "m2.dat")

# Preregistered version of Model 2

# m2 <- brm(log(response_time) ~ 1 + rank_dif + league_distance +
#             (1 + rank_dif + league_distance | participant),
#           test_data[test_data$condition == "leagues",],
#           family=exgaussian(),
#           prior = set_prior("normal(0, 2.5)", class = "b"),
#           control=list(max_treedepth = 12), iter=16000, refresh=10, chains=4)
# saveRDS(m2, "m2.dat")

